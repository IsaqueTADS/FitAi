import { Link } from 'expo-router';
import { ChevronLeft, Goal } from 'lucide-react-native';
import { Pressable, RefreshControl, View } from 'react-native';

import { Banner, BannerFooter, BannerHeading, BannerImage, BannerTitle } from '@/components/banner';
import { BannerScrollView } from '@/components/banner-scroll-view';
import { Logo } from '@/components/logo';
import { ScreenError, ScreenLoading } from '@/components/screen-state';
import { Badge, BadgeIcon } from '@/components/ui/badge';
import { Icon } from '@/components/ui/icon';
import { Text } from '@/components/ui/text';
import { RestDaySummary, WorkoutDaySummary } from '@/components/workout-day-summary';
import { useRefresh } from '@/hooks/use-refresh';
import { useWorkoutPlan } from '@/hooks/use-workout-plan';
import { sortByWeekDay } from '@/lib/date';

type WorkoutPlanViewProps = { workoutPlanId: string; onBack?: () => void };

function WorkoutPlanView({ workoutPlanId, onBack }: WorkoutPlanViewProps) {
  const { data: workoutPlan, isPending, refetch } = useWorkoutPlan(workoutPlanId);
  const { isRefreshing, refresh } = useRefresh(refetch);

  return (
    <BannerScrollView
      contentContainerClassName="grow pb-safe-offset-5"
      refreshControl={<RefreshControl refreshing={isRefreshing} onRefresh={refresh} />}
    >
      <Banner>
        <BannerImage source={require('@/assets/images/workout-plan-banner.webp')} />
        <View className="flex-row items-center gap-3">
          {onBack && (
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Voltar"
              hitSlop={12}
              className="active:opacity-70"
              onPress={onBack}
            >
              <Icon as={ChevronLeft} className="size-6 text-white" />
            </Pressable>
          )}
          <Logo className="text-white" />
        </View>
        <BannerFooter>
          <BannerHeading className="gap-3">
            {workoutPlan && (
              <Badge>
                <BadgeIcon as={Goal} />
                <Text numberOfLines={1} className="shrink">
                  {workoutPlan.name}
                </Text>
              </Badge>
            )}
            <BannerTitle accessibilityRole="header">Plano de Treino</BannerTitle>
          </BannerHeading>
        </BannerFooter>
      </Banner>
      {workoutPlan && (
        <View className="gap-3 p-5">
          {sortByWeekDay(workoutPlan.workoutDays).map((day) =>
            day.isRest ? (
              <RestDaySummary key={day.id} weekDay={day.weekDay} />
            ) : (
              <Link
                key={day.id}
                asChild
                href={{
                  pathname: '/workout-plans/[workoutPlanId]/days/[workoutDayId]',
                  params: { workoutPlanId, workoutDayId: day.id },
                }}
              >
                <Pressable accessibilityRole="button" className="active:opacity-80">
                  <WorkoutDaySummary
                    name={day.name}
                    weekDay={day.weekDay}
                    estimatedDurationInSeconds={day.estimatedDurationInSeconds}
                    exercisesCount={day.exercisesCount}
                    coverImageUrl={day.coverImageUrl}
                  />
                </Pressable>
              </Link>
            ),
          )}
        </View>
      )}
      {!workoutPlan && isPending && <ScreenLoading />}
      {!workoutPlan && !isPending && (
        <ScreenError message="Não foi possível carregar o plano de treino." onRetry={refetch} />
      )}
    </BannerScrollView>
  );
}

export { WorkoutPlanView };
