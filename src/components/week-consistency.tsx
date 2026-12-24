import {
  ConsistencyDay,
  ConsistencyLabel,
  ConsistencySquare,
  ConsistencyWeek,
  type ConsistencyStatus,
} from '@/components/consistency';
import type { ConsistencyByDay } from '@/hooks/use-home';
import { parseDateKey } from '@/lib/date';

const WEEK_DAY_INITIALS = ['D', 'S', 'T', 'Q', 'Q', 'S', 'S'];

type GetConsistencyStatusOptions = {
  consistencyByDay: ConsistencyByDay;
  dateKey: string;
  today: string;
};

function getConsistencyStatus({
  consistencyByDay,
  dateKey,
  today,
}: GetConsistencyStatusOptions): ConsistencyStatus {
  const day = consistencyByDay[dateKey];

  if (day?.workoutDayCompleted) {
    return 'completed';
  }

  if (day?.workoutDayStarted) {
    return 'started';
  }

  return dateKey === today ? 'today' : 'empty';
}

function WeekConsistency({
  consistencyByDay,
  today,
}: Omit<GetConsistencyStatusOptions, 'dateKey'>) {
  return (
    <ConsistencyWeek className="flex-1">
      {Object.keys(consistencyByDay)
        .sort()
        .map((dateKey) => (
          <ConsistencyDay key={dateKey}>
            <ConsistencySquare
              status={getConsistencyStatus({ consistencyByDay, dateKey, today })}
            />
            <ConsistencyLabel>{WEEK_DAY_INITIALS[parseDateKey(dateKey).getDay()]}</ConsistencyLabel>
          </ConsistencyDay>
        ))}
    </ConsistencyWeek>
  );
}

export { WeekConsistency, getConsistencyStatus };
