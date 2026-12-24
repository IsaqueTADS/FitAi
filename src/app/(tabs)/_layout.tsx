import { Redirect, router } from 'expo-router';
import { TabList, TabSlot, TabTrigger, Tabs } from 'expo-router/ui';
import { Calendar, ChartNoAxesColumn, House, Sparkles, UserRound } from 'lucide-react-native';

import { ScreenError, ScreenLoading } from '@/components/screen-state';
import { SignOutButton } from '@/components/sign-out-button';
import { TabBar, TabBarAction, TabBarItem } from '@/components/tab-bar';
import { Icon } from '@/components/ui/icon';
import { useHome } from '@/hooks/use-home';

export default function TabsLayout() {
  const { data: home, isPending, refetch } = useHome();

  if (!home) {
    return isPending ? (
      <ScreenLoading className="bg-background" />
    ) : (
      <ScreenError
        className="bg-background"
        message="Não foi possível carregar seus treinos. Verifique sua conexão."
        onRetry={refetch}
      >
        <SignOutButton />
      </ScreenError>
    );
  }

  if (!home.activeWorkoutPlanId) {
    return <Redirect href="/onboarding" />;
  }

  return (
    <Tabs>
      <TabSlot />
      <TabList asChild>
        <TabBar>
          <TabTrigger name="home" href="/" asChild>
            <TabBarItem accessibilityLabel="Início">
              <Icon as={House} />
            </TabBarItem>
          </TabTrigger>
          <TabTrigger name="plan" href="/plan" asChild>
            <TabBarItem accessibilityLabel="Plano de treino">
              <Icon as={Calendar} />
            </TabBarItem>
          </TabTrigger>
          <TabBarAction accessibilityLabel="Falar com o Coach AI" onPress={() => router.push('/chat')}>
            <Icon as={Sparkles} />
          </TabBarAction>
          <TabTrigger name="stats" href="/stats" asChild>
            <TabBarItem accessibilityLabel="Evolução">
              <Icon as={ChartNoAxesColumn} />
            </TabBarItem>
          </TabTrigger>
          <TabTrigger name="profile" href="/profile" asChild>
            <TabBarItem accessibilityLabel="Perfil">
              <Icon as={UserRound} />
            </TabBarItem>
          </TabTrigger>
        </TabBar>
      </TabList>
    </Tabs>
  );
}
