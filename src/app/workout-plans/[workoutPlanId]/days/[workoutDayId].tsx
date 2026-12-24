import * as Haptics from 'expo-haptics';
import { useKeepAwake } from 'expo-keep-awake';
import { router, useLocalSearchParams } from 'expo-router';
import { ScrollView, View } from 'react-native';

import { ExerciseList } from '@/components/exercise-list';
import { ScreenHeader, ScreenHeaderBack, ScreenHeaderTitle } from '@/components/screen-header';
import { ScreenError, ScreenLoading } from '@/components/screen-state';
import { Button } from '@/components/ui/button';
import { Text } from '@/components/ui/text';
import { WorkoutDaySummary } from '@/components/workout-day-summary';
import { useHome } from '@/hooks/use-home';
import { useWorkoutDay, type WorkoutDay, type WorkoutDayPath } from '@/hooks/use-workout-day';
import { useCompleteWorkout, useStartWorkout } from '@/hooks/use-workout-session';
import { ApiError } from '@/lib/api';
import { WEEK_DAY_LABELS } from '@/lib/date';

export default function WorkoutDayScreen() {
  const path = useLocalSearchParams<WorkoutDayPath>();
  const { data: workoutDay, isPending, refetch } = useWorkoutDay(path);

  return (
    <View className="flex-1 bg-background">
      <ScreenHeader>
        <ScreenHeaderBack onPress={() => router.back()} />
        {workoutDay && <ScreenHeaderTitle>{WEEK_DAY_LABELS[workoutDay.weekDay]}</ScreenHeaderTitle>}
      </ScreenHeader>
      {workoutDay && <WorkoutDayDetails path={path} workoutDay={workoutDay} />}
      {!workoutDay && isPending && <ScreenLoading />}
      {!workoutDay && !isPending && (
        <ScreenError message="Não foi possível carregar o treino." onRetry={refetch} />
      )}
    </View>
  );
}

function getStartErrorMessage(error: Error) {
  if (error instanceof ApiError && error.status === 409) {
    return 'Este treino já foi iniciado.';
  }

  return 'Não foi possível iniciar o treino. Tente novamente.';
}

function WorkoutDayDetails({ path, workoutDay }: { path: WorkoutDayPath; workoutDay: WorkoutDay }) {
  const { data: home } = useHome();
  const startWorkout = useStartWorkout(path);
  const completeWorkout = useCompleteWorkout(path);
  const { name, weekDay, estimatedDurationInSeconds, exercises, coverImageUrl, sessions } =
    workoutDay;
  const sessionInProgress = sessions.find(({ completedAt }) => !completedAt);
  const isCompleted = sessions.some(({ completedAt }) => completedAt);
  const canStart = sessions.length === 0 && home?.activeWorkoutPlanId === path.workoutPlanId;

  const complete = (sessionId: string) => {
    completeWorkout.mutate(sessionId, {
      onSuccess: () => void Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success),
    });
  };

  return (
    <ScrollView contentContainerClassName="gap-5 px-5 pb-safe-offset-5">
      <WorkoutDaySummary
        name={name}
        weekDay={weekDay}
        estimatedDurationInSeconds={estimatedDurationInSeconds}
        exercisesCount={exercises.length}
        coverImageUrl={coverImageUrl}
        action={
          <>
            {canStart && (
              <Button
                size="sm"
                disabled={startWorkout.isPending}
                onPress={() => startWorkout.mutate()}
              >
                <Text>Iniciar Treino</Text>
              </Button>
            )}
            {isCompleted && <Text className="font-sans-semibold text-white/70">Concluído!</Text>}
          </>
        }
      />
      {startWorkout.error && (
        <Text accessibilityRole="alert" className="text-center text-destructive">
          {getStartErrorMessage(startWorkout.error)}
        </Text>
      )}
      <ExerciseList exercises={exercises} />
      {sessionInProgress && (
        <>
          <KeepScreenAwake />
          <Button
            variant="outline"
            disabled={completeWorkout.isPending}
            onPress={() => complete(sessionInProgress.id)}
          >
            <Text>Marcar como concluído</Text>
          </Button>
        </>
      )}
      {completeWorkout.isError && (
        <Text accessibilityRole="alert" className="text-center text-destructive">
          Não foi possível concluir o treino. Tente novamente.
        </Text>
      )}
    </ScrollView>
  );
}

function KeepScreenAwake() {
  useKeepAwake();

  return null;
}
