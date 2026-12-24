import { QueryCache, QueryClient, focusManager } from '@tanstack/react-query';
import { AppState } from 'react-native';

import { ApiError } from '@/lib/api';
import { authClient } from '@/lib/auth-client';

const STALE_TIME = 5 * 60 * 1000;
const MAX_RETRIES = 2;

export function isUnauthorized(error: Error) {
  return error instanceof ApiError && error.status === 401;
}

function isClientError(error: Error) {
  return error instanceof ApiError && error.status >= 400 && error.status < 500;
}

focusManager.setEventListener((setFocused) => {
  const subscription = AppState.addEventListener('change', (state) => {
    setFocused(state === 'active');
  });

  return () => subscription.remove();
});

export const queryClient = new QueryClient({
  queryCache: new QueryCache({
    onError: (error) => {
      if (isUnauthorized(error)) {
        void authClient.signOut();
      }
    },
  }),
  defaultOptions: {
    queries: {
      staleTime: STALE_TIME,
      retry: (failureCount, error) => !isClientError(error) && failureCount < MAX_RETRIES,
    },
  },
});
