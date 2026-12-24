import { useMutation, useQueryClient } from '@tanstack/react-query';

import type { TrainData } from '@/hooks/use-train-data';
import { requestApi } from '@/lib/api';

export type TrainDataInput = Omit<TrainData, 'userId' | 'userName'>;

export function useSaveTrainData() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (trainData: TrainDataInput) =>
      requestApi('/me', { method: 'PUT', body: trainData }),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['train-data'] }),
  });
}
