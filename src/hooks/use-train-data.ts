import { useQuery } from '@tanstack/react-query';

import { useSession } from '@/hooks/use-session';
import { requestApi } from '@/lib/api';

export type TrainData = {
  userId: string;
  userName: string;
  weightInGrams: number;
  heightInCentimeters: number;
  age: number;
  bodyFatPercentage: number;
};

export function useTrainData() {
  const { user } = useSession();

  return useQuery({
    queryKey: ['train-data', user?.id],
    queryFn: ({ signal }) => requestApi<TrainData | null>('/me', { signal }),
    enabled: user !== null,
  });
}
