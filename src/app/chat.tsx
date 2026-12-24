import { router, useLocalSearchParams } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { SquarePen, X } from 'lucide-react-native';
import { Pressable, View } from 'react-native';

import { CoachChat } from '@/components/coach-chat';
import { Button } from '@/components/ui/button';
import { Icon } from '@/components/ui/icon';
import { KeyboardAvoidingView } from '@/components/ui/keyboard-avoiding-view';
import { useCoachChat } from '@/hooks/use-coach-chat';
import { useSession } from '@/hooks/use-session';

function closeChat() {
  router.back();
}

export default function ChatScreen() {
  const { user } = useSession();
  const { message } = useLocalSearchParams<{ message?: string }>();

  if (!user) {
    return null;
  }

  return (
    <View className="flex-1">
      <StatusBar style="light" />
      <Pressable
        accessibilityRole="button"
        accessibilityLabel="Fechar chat"
        className="absolute inset-0 bg-black/60"
        onPress={closeChat}
      />
      <KeyboardAvoidingView className="pointer-events-box-none flex-1">
        <View className="pointer-events-box-none flex-1 px-4 pt-safe-offset-15 pb-safe-offset-4">
          <CoachChat
            userId={user.id}
            initialMessage={message}
            headerActions={<ChatActions userId={user.id} />}
          />
        </View>
      </KeyboardAvoidingView>
    </View>
  );
}

function ChatActions({ userId }: { userId: string }) {
  const { messages, isReplying, startOver } = useCoachChat(userId);

  return (
    <>
      {messages.length > 0 && (
        <Button
          variant="ghost"
          size="icon"
          accessibilityLabel="Nova conversa"
          disabled={isReplying}
          onPress={startOver}
        >
          <Icon as={SquarePen} />
        </Button>
      )}
      <Button variant="ghost" size="icon" accessibilityLabel="Fechar" onPress={closeChat}>
        <Icon as={X} className="size-6" />
      </Button>
    </>
  );
}
