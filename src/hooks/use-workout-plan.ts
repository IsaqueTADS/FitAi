import { useQuery } from '@tanstack/react-query';

import { requestApi } from '@/lib/api';
import type { WeekDay } from '@/lib/date';

export type WorkoutDaySummary = {
  id: string;
  name: string;
  weekDay: WeekDay;
  isRest: boolean;
  estimatedDurationInSeconds: number;
  exercisesCount: number;
  coverImageUrl?: string;
};

export type WorkoutPlan = { id: string; name: string; workoutDays: WorkoutDaySummary[] };

export function useWorkoutPlan(workoutPlanId: string) {
  return useQuery({
    queryKey: ['workout-plan', workoutPlanId],
    queryFn: ({ signal }) => requestApi<WorkoutPlan>(`/workout-plans/${workoutPlanId}`, { signal }),
  });
}
