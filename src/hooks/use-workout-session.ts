import { useMutation, useQueryClient } from '@tanstack/react-query';

import type { WorkoutDayPath } from '@/hooks/use-workout-day';
import { requestApi } from '@/lib/api';

function getSessionsPath({ workoutPlanId, workoutDayId }: WorkoutDayPath) {
  return `/workout-plans/${workoutPlanId}/days/${workoutDayId}/sessions`;
}

function useRefreshWorkout({ workoutPlanId, workoutDayId }: WorkoutDayPath) {
  const queryClient = useQueryClient();

  return () =>
    Promise.all([
      queryClient.invalidateQueries({ queryKey: ['workout-day', workoutPlanId, workoutDayId] }),
      queryClient.invalidateQueries({ queryKey: ['home'] }),
      queryClient.invalidateQueries({ queryKey: ['stats'] }),
    ]);
}

export function useStartWorkout(path: WorkoutDayPath) {
  const refreshWorkout = useRefreshWorkout(path);

  return useMutation({
    mutationFn: () => requestApi(getSessionsPath(path), { method: 'POST' }),
    onSettled: refreshWorkout,
  });
}

export function useCompleteWorkout(path: WorkoutDayPath) {
  const refreshWorkout = useRefreshWorkout(path);

  return useMutation({
    mutationFn: (sessionId: string) =>
      requestApi(`${getSessionsPath(path)}/${sessionId}`, {
        method: 'PATCH',
        body: { completedAt: new Date().toISOString() },
      }),
    onSettled: refreshWorkout,
  });
}
