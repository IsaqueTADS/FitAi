import { router, useLocalSearchParams } from 'expo-router';

import { WorkoutPlanView } from '@/components/workout-plan-view';

export default function WorkoutPlanScreen() {
  const { workoutPlanId } = useLocalSearchParams<{ workoutPlanId: string }>();

  return <WorkoutPlanView workoutPlanId={workoutPlanId} onBack={() => router.back()} />;
}
