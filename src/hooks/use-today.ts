import { useSyncExternalStore } from 'react';
import { AppState } from 'react-native';

import { toDateKey } from '@/lib/date';

function subscribe(onChange: () => void) {
  const subscription = AppState.addEventListener('change', onChange);

  return () => subscription.remove();
}

function getSnapshot() {
  return toDateKey(new Date());
}

export function useToday() {
  return useSyncExternalStore(subscribe, getSnapshot, getSnapshot);
}
