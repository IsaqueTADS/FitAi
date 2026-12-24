import { useChat } from '@ai-sdk/react';

import { deleteStoredCoachMessages, getCoachChat } from '@/lib/coach-chat';

const RENDER_INTERVAL_IN_MS = 60;

export function useCoachChat(userId: string) {
  const { messages, status, error, sendMessage, regenerate, setMessages, clearError } = useChat({
    chat: getCoachChat(userId),
    experimental_throttle: RENDER_INTERVAL_IN_MS,
  });

  const startOver = () => {
    clearError();
    setMessages([]);
    deleteStoredCoachMessages(userId);
  };

  return {
    messages,
    error,
    isReplying: status === 'submitted' || status === 'streaming',
    send: (text: string) => void sendMessage({ text }),
    retry: () => void regenerate(),
    startOver,
  };
}
