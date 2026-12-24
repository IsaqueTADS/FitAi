import { useRef } from 'react';
import type { ScrollViewInstance } from 'react-native';

import {
  ConsistencyHeatmap,
  ConsistencyLabel,
  ConsistencyMonth,
  ConsistencyMonthWeek,
  ConsistencyMonthWeeks,
  ConsistencySquare,
} from '@/components/consistency';
import { getConsistencyStatus } from '@/components/week-consistency';
import type { ConsistencyByDay } from '@/hooks/use-home';
import { addDays, getMonday, parseDateKey, toDateKey } from '@/lib/date';

const MONTH_LABELS = [
  'Jan',
  'Fev',
  'Mar',
  'Abr',
  'Mai',
  'Jun',
  'Jul',
  'Ago',
  'Set',
  'Out',
  'Nov',
  'Dez',
];

type Month = { label: string; weeks: string[][] };

function groupWeeksByMonth(from: string, today: string) {
  const months: Month[] = [];
  const lastDate = parseDateKey(today);
  const endOfMonth = new Date(lastDate.getFullYear(), lastDate.getMonth() + 1, 0);

  for (
    let monday = getMonday(parseDateKey(from));
    monday <= endOfMonth;
    monday = addDays(monday, 7)
  ) {
    const label = MONTH_LABELS[addDays(monday, 3).getMonth()];
    const week = Array.from({ length: 7 }, (_, index) => toDateKey(addDays(monday, index)));
    const currentMonth = months.at(-1);

    if (currentMonth?.label === label) {
      currentMonth.weeks.push(week);
    } else {
      months.push({ label, weeks: [week] });
    }
  }

  return months;
}

type MonthsConsistencyProps = { consistencyByDay: ConsistencyByDay; from: string; today: string };

function MonthsConsistency({ consistencyByDay, from, today }: MonthsConsistencyProps) {
  const scrollViewRef = useRef<ScrollViewInstance>(null);

  return (
    <ConsistencyHeatmap
      ref={scrollViewRef}
      onContentSizeChange={() => scrollViewRef.current?.scrollToEnd({ animated: false })}
    >
      {groupWeeksByMonth(from, today).map(({ label, weeks }) => (
        <ConsistencyMonth key={weeks[0][0]}>
          <ConsistencyLabel>{label}</ConsistencyLabel>
          <ConsistencyMonthWeeks>
            {weeks.map((week) => (
              <ConsistencyMonthWeek key={week[0]}>
                {week.map((dateKey) => (
                  <ConsistencySquare
                    key={dateKey}
                    status={getConsistencyStatus({ consistencyByDay, dateKey, today })}
                  />
                ))}
              </ConsistencyMonthWeek>
            ))}
          </ConsistencyMonthWeeks>
        </ConsistencyMonth>
      ))}
    </ConsistencyHeatmap>
  );
}

export { MonthsConsistency };
