import { router } from 'expo-router';
import { Zap } from 'lucide-react-native';
import { View } from 'react-native';

import {
  ExerciseCard,
  ExerciseCardDetail,
  ExerciseCardDetails,
  ExerciseCardHeader,
  ExerciseCardHelp,
  ExerciseCardTitle,
} from '@/components/exercise-card';
import { BadgeIcon } from '@/components/ui/badge';
import { Text } from '@/components/ui/text';
import type { Exercise } from '@/hooks/use-workout-day';
import { formatCount } from '@/lib/format';

function askHowToPerform(exerciseName: string) {
  router.push({
    pathname: '/chat',
    params: { message: `Como executar o exercício ${exerciseName} corretamente?` },
  });
}

function ExerciseList({ exercises }: { exercises: Exercise[] }) {
  return (
    <View className="gap-3">
      {exercises.map(({ id, name, sets, reps, restTimeInSeconds }) => (
        <ExerciseCard key={id}>
          <ExerciseCardHeader>
            <ExerciseCardTitle>{name}</ExerciseCardTitle>
            <ExerciseCardHelp
              accessibilityLabel={`Como executar ${name}`}
              onPress={() => askHowToPerform(name)}
            />
          </ExerciseCardHeader>
          <ExerciseCardDetails>
            <ExerciseCardDetail>
              <Text>{formatCount(sets, 'série', 'séries')}</Text>
            </ExerciseCardDetail>
            <ExerciseCardDetail>
              <Text>{formatCount(reps, 'rep', 'reps')}</Text>
            </ExerciseCardDetail>
            <ExerciseCardDetail>
              <BadgeIcon as={Zap} />
              <Text>{restTimeInSeconds}s</Text>
            </ExerciseCardDetail>
          </ExerciseCardDetails>
        </ExerciseCard>
      ))}
    </View>
  );
}

export { ExerciseList };
