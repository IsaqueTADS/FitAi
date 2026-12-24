import { authClient } from '@/lib/auth-client';

export function useSession() {
  const { data, error, isPending, isRefetching } = authClient.useSession();

  return {
    user: data?.user ?? null,
    isSignedIn: data !== null,
    hasError: error !== null,
    isLoading: isPending || isRefetching,
    isRestoring: isPending && data === null,
  };
}
