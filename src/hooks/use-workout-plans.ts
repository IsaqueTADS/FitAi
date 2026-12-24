import { useQuery } from '@tanstack/react-query';

import { useSession } from '@/hooks/use-session';
import { requestApi } from '@/lib/api';

export type WorkoutPlanListItem = {
  id: string;
  name: string;
  isActive: boolean;
  workoutDays: { id: string; isRest: boolean }[];
};

export function useWorkoutPlans() {
  const { user } = useSession();

  return useQuery({
    queryKey: ['workout-plans', user?.id],
    queryFn: ({ signal }) => requestApi<WorkoutPlanListItem[]>('/workout-plans', { signal }),
    enabled: user !== null,
  });
}
