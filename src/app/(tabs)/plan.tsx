import { WorkoutPlanView } from '@/components/workout-plan-view';
import { useHome } from '@/hooks/use-home';

export default function PlanScreen() {
  const { data: home } = useHome();

  if (!home?.activeWorkoutPlanId) {
    return null;
  }

  return <WorkoutPlanView workoutPlanId={home.activeWorkoutPlanId} />;
}
