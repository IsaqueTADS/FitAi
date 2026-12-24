import { Chat } from '@ai-sdk/react';
import { DefaultChatTransport, getToolName, isToolUIPart, type UIMessage } from 'ai';
import { fetch as expoFetch } from 'expo/fetch';
import Storage from 'expo-sqlite/kv-store';

import { ApiError } from '@/lib/api';
import { API_URL, authClient } from '@/lib/auth-client';
import { isUnauthorized, queryClient } from '@/lib/query-client';

type CoachChat = Chat<UIMessage>;

const TOOLS_THAT_CHANGE_DATA = ['createWorkoutPlan', 'updateUserTrainData'];

let currentCoachChat: { userId: string; chat: CoachChat } | null = null;

function getStorageKey(userId: string) {
  return `coach-chat:${userId}`;
}

function loadMessages(userId: string): UIMessage[] {
  const storedMessages = Storage.getItemSync(getStorageKey(userId));

  if (!storedMessages) {
    return [];
  }

  try {
    return JSON.parse(storedMessages);
  } catch {
    return [];
  }
}

function saveMessages(userId: string, messages: UIMessage[]) {
  Storage.setItemSync(getStorageKey(userId), JSON.stringify(messages));
}

// The model rejects a history with tool calls that have no result, which is what an interrupted reply leaves behind.
function removeUnfinishedToolCalls(messages: UIMessage[]) {
  return messages
    .map((message) => ({
      ...message,
      parts: message.parts.filter(
        (part) =>
          !isToolUIPart(part) || part.state === 'output-available' || part.state === 'output-error',
      ),
    }))
    .filter((message) => message.parts.length > 0);
}

function hasChangedData(message: UIMessage) {
  return message.parts.some(
    (part) => isToolUIPart(part) && TOOLS_THAT_CHANGE_DATA.includes(getToolName(part)),
  );
}

async function requestCoach(input: RequestInfo | URL, init?: RequestInit) {
  const response = await expoFetch(String(input), init as Parameters<typeof expoFetch>[1]);

  if (!response.ok) {
    throw new ApiError('Coach request failed', response.status);
  }

  return response as unknown as Response;
}

function createCoachChat(userId: string): CoachChat {
  return new Chat<UIMessage>({
    messages: loadMessages(userId),
    transport: new DefaultChatTransport({
      api: `${API_URL}/ai`,
      fetch: requestCoach,
      credentials: 'omit',
      headers: () => ({ Cookie: authClient.getCookie() }),
      prepareSendMessagesRequest: ({ messages }) => ({
        body: { messages: removeUnfinishedToolCalls(messages) },
      }),
    }),
    onFinish: ({ message, messages }) => {
      if (currentCoachChat?.userId !== userId) {
        return;
      }

      saveMessages(userId, messages);

      if (hasChangedData(message)) {
        void queryClient.invalidateQueries();
      }
    },
    onError: (error) => {
      if (isUnauthorized(error)) {
        void authClient.signOut();
      }
    },
  });
}

export function getCoachChat(userId: string) {
  if (currentCoachChat?.userId !== userId) {
    currentCoachChat = { userId, chat: createCoachChat(userId) };
  }

  return currentCoachChat.chat;
}

export function deleteStoredCoachMessages(userId: string) {
  Storage.removeItemSync(getStorageKey(userId));
}

export function deleteCoachChats() {
  const coachChat = currentCoachChat;

  currentCoachChat = null;
  void coachChat?.chat.stop();
  Storage.clearSync();
}
