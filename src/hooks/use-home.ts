import { useQuery } from '@tanstack/react-query';

import { useSession } from '@/hooks/use-session';
import { useToday } from '@/hooks/use-today';
import type { WorkoutDaySummary } from '@/hooks/use-workout-plan';
import { requestApi } from '@/lib/api';

export type ConsistencyByDay = Record<
  string,
  { workoutDayCompleted: boolean; workoutDayStarted: boolean } | undefined
>;

export type HomeData = {
  activeWorkoutPlanId?: string;
  todayWorkoutDay?: WorkoutDaySummary & { workoutPlanId: string };
  workoutStreak: number;
  consistencyByDay: ConsistencyByDay;
};

export function useHome() {
  const { user } = useSession();
  const today = useToday();

  return useQuery({
    queryKey: ['home', user?.id, today],
    queryFn: ({ signal }) => requestApi<HomeData>(`/home/${today}`, { signal }),
    enabled: user !== null,
  });
}
