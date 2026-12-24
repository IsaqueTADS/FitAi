import { Link } from 'expo-router';
import { Pressable, RefreshControl, View } from 'react-native';

import {
  Banner,
  BannerDescription,
  BannerFooter,
  BannerHeading,
  BannerImage,
  BannerTitle,
} from '@/components/banner';
import { BannerScrollView } from '@/components/banner-scroll-view';
import { Logo } from '@/components/logo';
import { Section, SectionAction, SectionHeader, SectionTitle } from '@/components/section';
import { StreakCounter, StreakCounterIcon, StreakCounterValue } from '@/components/streak';
import { Button } from '@/components/ui/button';
import { Text } from '@/components/ui/text';
import { WeekConsistency } from '@/components/week-consistency';
import { RestDaySummary, WorkoutDaySummary } from '@/components/workout-day-summary';
import { useHome } from '@/hooks/use-home';
import { useRefresh } from '@/hooks/use-refresh';
import { useSession } from '@/hooks/use-session';
import { useToday } from '@/hooks/use-today';
import { formatCount } from '@/lib/format';

function getGreeting({ isRestDay, isCompleted }: { isRestDay: boolean; isCompleted: boolean }) {
  if (isCompleted) {
    return 'Treino de hoje concluído!';
  }

  return isRestDay ? 'Hoje é dia de descansar.' : 'Bora treinar hoje?';
}

export default function HomeScreen() {
  const { user } = useSession();
  const today = useToday();
  const { data: home, refetch } = useHome();
  const { isRefreshing, refresh } = useRefresh(refetch);

  if (!user || !home) {
    return null;
  }

  const { todayWorkoutDay, workoutStreak, consistencyByDay } = home;
  const isRestDay = todayWorkoutDay?.isRest ?? true;
  const isCompleted = consistencyByDay[today]?.workoutDayCompleted ?? false;
  const todayWorkoutHref = todayWorkoutDay && {
    pathname: '/workout-plans/[workoutPlanId]/days/[workoutDayId]' as const,
    params: {
      workoutPlanId: todayWorkoutDay.workoutPlanId,
      workoutDayId: todayWorkoutDay.id,
    },
  };

  return (
    <BannerScrollView
      contentContainerClassName="pb-5"
      refreshControl={<RefreshControl refreshing={isRefreshing} onRefresh={refresh} />}
    >
      <Banner>
        <BannerImage source={require('@/assets/images/home-banner.webp')} />
        <Logo className="text-white" />
        <BannerFooter>
          <BannerHeading>
            <BannerTitle accessibilityRole="header">Olá, {user.name.split(' ')[0]}</BannerTitle>
            <BannerDescription>{getGreeting({ isRestDay, isCompleted })}</BannerDescription>
          </BannerHeading>
          {todayWorkoutHref && !isRestDay && !isCompleted && (
            <Link href={todayWorkoutHref} asChild>
              <Button size="sm">
                <Text>Bora!</Text>
              </Button>
            </Link>
          )}
        </BannerFooter>
      </Banner>
      <Section>
        <SectionHeader>
          <SectionTitle>Consistência</SectionTitle>
          <Link href="/stats" asChild>
            <SectionAction>
              <Text>Ver histórico</Text>
            </SectionAction>
          </Link>
        </SectionHeader>
        <View className="flex-row gap-3">
          <WeekConsistency consistencyByDay={consistencyByDay} today={today} />
          <StreakCounter
            accessible
            accessibilityLabel={`Sequência de ${formatCount(workoutStreak, 'dia', 'dias')}`}
          >
            <StreakCounterIcon />
            <StreakCounterValue>{workoutStreak}</StreakCounterValue>
          </StreakCounter>
        </View>
      </Section>
      {todayWorkoutDay && todayWorkoutHref && (
        <Section>
          <SectionHeader>
            <SectionTitle>Treino de Hoje</SectionTitle>
            <Link href="/plan" asChild>
              <SectionAction>
                <Text>Ver treinos</Text>
              </SectionAction>
            </Link>
          </SectionHeader>
          {isRestDay ? (
            <RestDaySummary weekDay={todayWorkoutDay.weekDay} />
          ) : (
            <Link href={todayWorkoutHref} asChild>
              <Pressable accessibilityRole="button" className="active:opacity-80">
                <WorkoutDaySummary
                  name={todayWorkoutDay.name}
                  weekDay={todayWorkoutDay.weekDay}
                  estimatedDurationInSeconds={todayWorkoutDay.estimatedDurationInSeconds}
                  exercisesCount={todayWorkoutDay.exercisesCount}
                  coverImageUrl={todayWorkoutDay.coverImageUrl}
                />
              </Pressable>
            </Link>
          )}
        </Section>
      )}
    </BannerScrollView>
  );
}
