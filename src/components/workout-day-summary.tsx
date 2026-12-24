import { Calendar, Dumbbell, Timer, Zap } from 'lucide-react-native';
import type { ReactNode } from 'react';

import { Badge, BadgeIcon } from '@/components/ui/badge';
import { Icon } from '@/components/ui/icon';
import { Text } from '@/components/ui/text';
import {
  RestDayCard,
  RestDayCardContent,
  RestDayCardTitle,
  WorkoutDayCard,
  WorkoutDayCardContent,
  WorkoutDayCardDetail,
  WorkoutDayCardDetailIcon,
  WorkoutDayCardDetails,
  WorkoutDayCardFooter,
  WorkoutDayCardImage,
  WorkoutDayCardTitle,
} from '@/components/workout-day-card';
import { WEEK_DAY_LABELS, type WeekDay } from '@/lib/date';
import { formatCount, formatMinutes } from '@/lib/format';

type WorkoutDaySummaryProps = {
  name: string;
  weekDay: WeekDay;
  estimatedDurationInSeconds: number;
  exercisesCount: number;
  coverImageUrl?: string;
  action?: ReactNode;
};

function WorkoutDaySummary({
  name,
  weekDay,
  estimatedDurationInSeconds,
  exercisesCount,
  coverImageUrl,
  action,
}: WorkoutDaySummaryProps) {
  return (
    <WorkoutDayCard>
      {coverImageUrl && <WorkoutDayCardImage source={coverImageUrl} />}
      <Badge variant="overlay">
        <BadgeIcon as={Calendar} />
        <Text>{WEEK_DAY_LABELS[weekDay]}</Text>
      </Badge>
      <WorkoutDayCardFooter>
        <WorkoutDayCardContent>
          <WorkoutDayCardTitle>{name}</WorkoutDayCardTitle>
          <WorkoutDayCardDetails>
            <WorkoutDayCardDetail>
              <WorkoutDayCardDetailIcon as={Timer} />
              <Text>{formatMinutes(estimatedDurationInSeconds)}</Text>
            </WorkoutDayCardDetail>
            <WorkoutDayCardDetail>
              <WorkoutDayCardDetailIcon as={Dumbbell} />
              <Text>{formatCount(exercisesCount, 'exercício', 'exercícios')}</Text>
            </WorkoutDayCardDetail>
          </WorkoutDayCardDetails>
        </WorkoutDayCardContent>
        {action}
      </WorkoutDayCardFooter>
    </WorkoutDayCard>
  );
}

function RestDaySummary({ weekDay }: { weekDay: WeekDay }) {
  return (
    <RestDayCard>
      <Badge variant="subtle">
        <BadgeIcon as={Calendar} />
        <Text>{WEEK_DAY_LABELS[weekDay]}</Text>
      </Badge>
      <RestDayCardContent>
        <Icon as={Zap} />
        <RestDayCardTitle>Descanso</RestDayCardTitle>
      </RestDayCardContent>
    </RestDayCard>
  );
}

export { RestDaySummary, WorkoutDaySummary };
