import { useQuery } from '@tanstack/react-query';

import { requestApi } from '@/lib/api';
import type { WeekDay } from '@/lib/date';

export type Exercise = {
  id: string;
  name: string;
  order: number;
  sets: number;
  reps: number;
  restTimeInSeconds: number;
};

export type WorkoutSession = { id: string; startedAt?: string; completedAt?: string };

export type WorkoutDay = {
  id: string;
  name: string;
  weekDay: WeekDay;
  isRest: boolean;
  estimatedDurationInSeconds: number;
  coverImageUrl?: string;
  exercises: Exercise[];
  sessions: WorkoutSession[];
};

export type WorkoutDayPath = { workoutPlanId: string; workoutDayId: string };

export function useWorkoutDay({ workoutPlanId, workoutDayId }: WorkoutDayPath) {
  return useQuery({
    queryKey: ['workout-day', workoutPlanId, workoutDayId],
    queryFn: ({ signal }) =>
      requestApi<WorkoutDay>(`/workout-plans/${workoutPlanId}/days/${workoutDayId}`, { signal }),
  });
}
