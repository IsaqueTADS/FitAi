import { useQuery } from '@tanstack/react-query';

import type { ConsistencyByDay } from '@/hooks/use-home';
import { useSession } from '@/hooks/use-session';
import { requestApi } from '@/lib/api';

export type Stats = {
  workoutStreak: number;
  consistencyByDay: ConsistencyByDay;
  completedWorkoutsCount: number;
  conclusionRate: number;
  totalTimeInSeconds: number;
};

export function useStats({ from, to }: { from: string; to: string }) {
  const { user } = useSession();

  return useQuery({
    queryKey: ['stats', user?.id, from, to],
    queryFn: ({ signal }) => requestApi<Stats>(`/stats?from=${from}&to=${to}`, { signal }),
    enabled: user !== null,
  });
}
