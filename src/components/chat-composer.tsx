import { ArrowUp } from 'lucide-react-native';
import { createContext, use, type ComponentProps, type PropsWithChildren } from 'react';
import { View } from 'react-native';

import { Button, type ButtonProps } from '@/components/ui/button';
import { Icon } from '@/components/ui/icon';
import { Input, type InputProps } from '@/components/ui/input';
import { cn } from '@/lib/utils';

type ChatComposerContextValue = {
  state: { message: string; status: 'ready' | 'sending' };
  actions: { changeMessage: (message: string) => void; submit: () => void };
};

const ChatComposerContext = createContext<ChatComposerContextValue | null>(null);

function useChatComposer() {
  const context = use(ChatComposerContext);

  if (!context) {
    throw new Error('ChatComposer components must be used within ChatComposerProvider');
  }

  const { state, actions } = context;
  const canSubmit = state.status === 'ready' && state.message.trim().length > 0;

  return { state, actions, canSubmit };
}

function ChatComposerProvider({
  state,
  actions,
  children,
}: PropsWithChildren<ChatComposerContextValue>) {
  return <ChatComposerContext value={{ state, actions }}>{children}</ChatComposerContext>;
}

function ChatComposer({ className, ...props }: ComponentProps<typeof View>) {
  return (
    <View
      className={cn('flex-row items-center gap-2 border-t border-border p-5', className)}
      {...props}
    />
  );
}

function ChatComposerInput({ className, ...props }: InputProps) {
  const { state, actions, canSubmit } = useChatComposer();

  return (
    <Input
      accessibilityLabel="Mensagem"
      placeholder="Digite sua mensagem"
      returnKeyType="send"
      submitBehavior="submit"
      value={state.message}
      onChangeText={actions.changeMessage}
      onSubmitEditing={() => {
        if (canSubmit) {
          actions.submit();
        }
      }}
      className={cn('flex-1', className)}
      {...props}
    />
  );
}

function ChatComposerSubmit(props: Omit<ButtonProps, 'children'>) {
  const { actions, canSubmit } = useChatComposer();

  return (
    <Button
      accessibilityLabel="Enviar mensagem"
      size="icon"
      disabled={!canSubmit}
      onPress={actions.submit}
      {...props}
    >
      <Icon as={ArrowUp} />
    </Button>
  );
}

export { ChatComposer, ChatComposerInput, ChatComposerProvider, ChatComposerSubmit };
