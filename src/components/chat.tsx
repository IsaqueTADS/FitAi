import type { ComponentProps } from 'react';
import { Pressable, ScrollView, View } from 'react-native';
import { Sparkles } from 'lucide-react-native';

import { Icon } from '@/components/ui/icon';
import { Text, TextClassContext, type TextProps } from '@/components/ui/text';
import { cn } from '@/lib/utils';

type ChatViewProps = ComponentProps<typeof View>;

function Chat({ className, ...props }: ChatViewProps) {
  return (
    <View
      className={cn('flex-1 overflow-hidden rounded-2xl bg-background', className)}
      {...props}
    />
  );
}

function ChatHeader({ className, ...props }: ChatViewProps) {
  return (
    <View
      className={cn(
        'flex-row items-center justify-between border-b border-border p-5',
        className,
      )}
      {...props}
    />
  );
}

function ChatCoach({ className, ...props }: ChatViewProps) {
  return <View className={cn('flex-row items-center gap-2', className)} {...props} />;
}

function ChatCoachAvatar({ className, ...props }: ChatViewProps) {
  return (
    <View
      className={cn(
        'size-10.5 items-center justify-center rounded-full border border-primary/8 bg-primary/8',
        className,
      )}
      {...props}
    >
      <Icon as={Sparkles} className="size-4.5 text-primary" />
    </View>
  );
}

function ChatCoachContent({ className, ...props }: ChatViewProps) {
  return <View className={cn('gap-1.5', className)} {...props} />;
}

function ChatCoachName({ className, ...props }: TextProps) {
  return <Text variant="label" className={cn('leading-[1.05]', className)} {...props} />;
}

function ChatCoachStatus({ className, ...props }: TextProps) {
  return (
    <View className="flex-row items-center gap-1">
      <View className="size-2 rounded-full bg-online" />
      <Text className={cn('text-xs leading-[1.05] text-primary', className)} {...props} />
    </View>
  );
}

function ChatMessages({
  contentContainerClassName,
  ...props
}: ComponentProps<typeof ScrollView>) {
  return (
    <ScrollView
      keyboardShouldPersistTaps="handled"
      contentContainerClassName={cn('gap-5 p-5', contentContainerClassName)}
      {...props}
    />
  );
}

function ChatCoachMessage({ className, ...props }: ChatViewProps) {
  return (
    <TextClassContext value="text-secondary-foreground">
      <View
        className={cn('mr-10 self-start rounded-xl bg-secondary p-3', className)}
        {...props}
      />
    </TextClassContext>
  );
}

function ChatUserMessage({ className, ...props }: ChatViewProps) {
  return (
    <TextClassContext value="text-primary-foreground">
      <View className={cn('ml-10 self-end rounded-xl bg-primary p-3', className)} {...props} />
    </TextClassContext>
  );
}

function ChatSuggestions({
  className,
  contentContainerClassName,
  ...props
}: ComponentProps<typeof ScrollView>) {
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      keyboardShouldPersistTaps="handled"
      className={cn('mb-3 grow-0', className)}
      contentContainerClassName={cn('gap-2.5 px-5', contentContainerClassName)}
      {...props}
    />
  );
}

function ChatSuggestion({ className, ...props }: ComponentProps<typeof Pressable>) {
  return (
    <Pressable
      accessibilityRole="button"
      hitSlop={8}
      className={cn(
        'h-7.5 justify-center rounded-full bg-primary/10 px-4 active:opacity-70',
        className,
      )}
      {...props}
    />
  );
}

export {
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
};
