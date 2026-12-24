import { useMutation, useQueryClient } from '@tanstack/react-query';

import { authClient } from '@/lib/auth-client';
import { deleteCoachChats } from '@/lib/coach-chat';

export function useSignOut() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: () => authClient.signOut(),
    networkMode: 'always',
    onSettled: () => {
      deleteCoachChats();
      queryClient.clear();
    },
  });
}
