import { getToolName, isToolUIPart, type UIMessage } from 'ai';
import { useEffect, useRef, useState, type ReactNode } from 'react';
import {
  View,
  type NativeScrollEvent,
  type NativeSyntheticEvent,
  type ScrollViewInstance,
} from 'react-native';

import {
  Chat,
  ChatCoach,
  ChatCoachAvatar,
  ChatCoachContent,
  ChatCoachMessage,
  ChatCoachName,
  ChatCoachStatus,
  ChatHeader,
  ChatMessages,
  ChatSuggestion,
  ChatSuggestions,
  ChatUserMessage,
} from '@/components/chat';
import {
  ChatComposer,
  ChatComposerInput,
  ChatComposerProvider,
  ChatComposerSubmit,
} from '@/components/chat-composer';
import { Markdown } from '@/components/markdown';
import { Button } from '@/components/ui/button';
import { Spinner } from '@/components/ui/spinner';
import { Text } from '@/components/ui/text';
import { useCoachChat } from '@/hooks/use-coach-chat';
import { ApiError } from '@/lib/api';

type CoachChatProps = {
  userId: string;
  initialMessage?: string;
  className?: string;
  headerClassName?: string;
  composerClassName?: string;
  headerActions?: ReactNode;
  footer?: ReactNode;
};

const SUGGESTIONS = ['Monte meu plano de treino', 'Quero trocar meu plano', 'Dicas para hoje'];

const BOTTOM_THRESHOLD = 80;

const TOOL_LABELS: Record<string, string> = {
  getUserTrainData: 'Consultando seus dados',
  updateUserTrainData: 'Salvando seus dados',
  getWorkoutPlans: 'Consultando seus treinos',
  createWorkoutPlan: 'Montando seu plano de treino',
};

const DEFAULT_ACTIVITY = 'Digitando';

function getText(message: UIMessage) {
  return message.parts
    .map((part) => (part.type === 'text' ? part.text : ''))
    .filter(Boolean)
    .join('\n\n');
}

function getActivity(message?: UIMessage) {
  const lastPart = message?.role === 'assistant' ? message.parts.at(-1) : undefined;

  if (lastPart?.type === 'text' && lastPart.text.length > 0) {
    return null;
  }

  if (lastPart && isToolUIPart(lastPart) && lastPart.state !== 'output-available') {
    return TOOL_LABELS[getToolName(lastPart)] ?? DEFAULT_ACTIVITY;
  }

  return DEFAULT_ACTIVITY;
}

function getErrorMessage(error: Error) {
  if (error instanceof ApiError && error.status === 429) {
    return 'Você enviou muitas mensagens. Aguarde alguns minutos e tente de novo.';
  }

  return 'O Coach AI não conseguiu responder. Verifique sua conexão e tente de novo.';
}

function CoachChat({
  userId,
  initialMessage,
  className,
  headerClassName,
  composerClassName,
  headerActions,
  footer,
}: CoachChatProps) {
  const { messages, error, isReplying, send, retry } = useCoachChat(userId);
  const [draft, setDraft] = useState('');
  const scrollViewRef = useRef<ScrollViewInstance>(null);
  const isNearBottomRef = useRef(true);
  const hasSentInitialMessageRef = useRef(false);

  useEffect(() => {
    if (initialMessage && !isReplying && !hasSentInitialMessageRef.current) {
      hasSentInitialMessageRef.current = true;
      send(initialMessage);
    }
  }, [initialMessage, isReplying, send]);

  const activity = isReplying ? getActivity(messages.at(-1)) : null;

  const sendMessage = (text: string) => {
    isNearBottomRef.current = true;
    send(text);
  };

  const submitDraft = () => {
    sendMessage(draft.trim());
    setDraft('');
  };

  const scrollToEnd = () => {
    if (isNearBottomRef.current) {
      scrollViewRef.current?.scrollToEnd({ animated: false });
    }
  };

  const trackScroll = ({ nativeEvent }: NativeSyntheticEvent<NativeScrollEvent>) => {
    const { contentOffset, contentSize, layoutMeasurement } = nativeEvent;
    const distanceToBottom = contentSize.height - layoutMeasurement.height - contentOffset.y;

    isNearBottomRef.current = distanceToBottom < BOTTOM_THRESHOLD;
  };

  return (
    <Chat className={className}>
      <ChatHeader className={headerClassName}>
        <ChatCoach>
          <ChatCoachAvatar />
          <ChatCoachContent>
            <ChatCoachName>Coach AI</ChatCoachName>
            <ChatCoachStatus>Online</ChatCoachStatus>
          </ChatCoachContent>
        </ChatCoach>
        <View className="flex-row items-center">{headerActions}</View>
      </ChatHeader>
      <ChatMessages
        ref={scrollViewRef}
        className="flex-1"
        scrollEventThrottle={16}
        onScroll={trackScroll}
        onLayout={scrollToEnd}
        onContentSizeChange={scrollToEnd}
      >
        {messages.map((message) => {
          const text = getText(message);

          if (!text) {
            return null;
          }

          return message.role === 'user' ? (
            <ChatUserMessage key={message.id}>
              <Text>{text}</Text>
            </ChatUserMessage>
          ) : (
            <ChatCoachMessage
              key={message.id}
              className={text.includes('\n') ? 'self-stretch' : undefined}
            >
              <Markdown>{text}</Markdown>
            </ChatCoachMessage>
          );
        })}
        {activity && (
          <ChatCoachMessage
            accessible
            accessibilityLiveRegion="polite"
            accessibilityLabel={activity}
            className="flex-row items-center gap-2"
          >
            <Spinner size="small" />
            <Text>{activity}...</Text>
          </ChatCoachMessage>
        )}
        {error && !isReplying && (
          <View className="items-start gap-3">
            <Text accessibilityRole="alert" className="text-destructive">
              {getErrorMessage(error)}
            </Text>
            <Button variant="outline" size="sm" onPress={retry}>
              <Text>Tentar novamente</Text>
            </Button>
          </View>
        )}
      </ChatMessages>
      {footer}
      {messages.length === 0 && !initialMessage && (
        <ChatSuggestions>
          {SUGGESTIONS.map((suggestion) => (
            <ChatSuggestion key={suggestion} onPress={() => sendMessage(suggestion)}>
              <Text>{suggestion}</Text>
            </ChatSuggestion>
          ))}
        </ChatSuggestions>
      )}
      <ChatComposerProvider
        state={{ message: draft, status: isReplying ? 'sending' : 'ready' }}
        actions={{ changeMessage: setDraft, submit: submitDraft }}
      >
        <ChatComposer className={composerClassName}>
          <ChatComposerInput />
          <ChatComposerSubmit />
        </ChatComposer>
      </ChatComposerProvider>
    </Chat>
  );
}

export { CoachChat };
