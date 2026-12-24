import { router } from 'expo-router';
import { LogOut } from 'lucide-react-native';
import { useEffect } from 'react';
import { Keyboard, View } from 'react-native';

import { CoachChat } from '@/components/coach-chat';
import { Button } from '@/components/ui/button';
import { Icon } from '@/components/ui/icon';
import { KeyboardAvoidingView } from '@/components/ui/keyboard-avoiding-view';
import { Text } from '@/components/ui/text';
import { useCoachChat } from '@/hooks/use-coach-chat';
import { useHome } from '@/hooks/use-home';
import { useSession } from '@/hooks/use-session';
import { useSignOut } from '@/hooks/use-sign-out';

const FIRST_MESSAGE = 'Quero começar a melhorar minha saúde!';
const TIME_TO_READ_REPLY_IN_MS = 5000;

export default function OnboardingScreen() {
  const { user } = useSession();

  if (!user) {
    return null;
  }

  return <OnboardingChat userId={user.id} />;
}

function goToProfile() {
  router.replace('/profile');
}

function OnboardingChat({ userId }: { userId: string }) {
  const { data: home } = useHome();
  const { messages, isReplying } = useCoachChat(userId);
  const { mutate: signOut, isPending: isSigningOut } = useSignOut();
  const isFinished = home?.activeWorkoutPlanId !== undefined && !isReplying;

  useEffect(() => {
    if (!isFinished) {
      return;
    }

    Keyboard.dismiss();

    const timeout = setTimeout(goToProfile, TIME_TO_READ_REPLY_IN_MS);

    return () => clearTimeout(timeout);
  }, [isFinished]);

  return (
    <KeyboardAvoidingView className="flex-1 bg-background">
      <CoachChat
        userId={userId}
        initialMessage={messages.length === 0 ? FIRST_MESSAGE : undefined}
        className="rounded-none"
        headerClassName="pt-safe-offset-5"
        composerClassName="pb-safe-offset-5"
        headerActions={
          <Button
            variant="ghost"
            size="icon"
            accessibilityLabel="Sair da conta"
            disabled={isSigningOut}
            onPress={() => signOut()}
          >
            <Icon as={LogOut} />
          </Button>
        }
        footer={
          isFinished && (
            <View className="items-center gap-3 border-t border-border bg-primary/8 p-5">
              <Text accessibilityLiveRegion="polite" className="text-center">
                Seu treino está pronto! Abrindo seu perfil...
              </Text>
              <Button onPress={goToProfile}>
                <Text>Ver meu perfil</Text>
              </Button>
            </View>
          )
        }
      />
    </KeyboardAvoidingView>
  );
}
