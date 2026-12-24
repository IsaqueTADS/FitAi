import { cva } from 'class-variance-authority';
import type { ComponentProps } from 'react';
import { ScrollView, View } from 'react-native';

import { Card, type CardProps } from '@/components/ui/card';
import { Text, type TextProps } from '@/components/ui/text';
import { cn } from '@/lib/utils';

type ConsistencyStatus = 'completed' | 'started' | 'today' | 'empty';

type ConsistencyViewProps = ComponentProps<typeof View>;

const STATUS_LABELS: Record<ConsistencyStatus, string> = {
  completed: 'Treino concluído',
  started: 'Treino iniciado',
  today: 'Hoje',
  empty: 'Sem treino',
};

const consistencySquareVariants = cva('size-5 rounded-md', {
  variants: {
    status: {
      completed: 'bg-primary',
      started: 'bg-primary/20',
      today: 'border-[1.6px] border-primary',
      empty: 'border border-border',
    },
  },
});

function ConsistencySquare({
  className,
  status,
  ...props
}: ConsistencyViewProps & { status: ConsistencyStatus }) {
  return (
    <View
      accessible
      accessibilityLabel={STATUS_LABELS[status]}
      className={cn(consistencySquareVariants({ status }), className)}
      {...props}
    />
  );
}

function ConsistencyWeek({ className, ...props }: CardProps) {
  return <Card className={cn('flex-row justify-between gap-0', className)} {...props} />;
}

function ConsistencyDay({ className, ...props }: ConsistencyViewProps) {
  return <View className={cn('items-center gap-1.5', className)} {...props} />;
}

function ConsistencyLabel(props: TextProps) {
  return <Text variant="caption" {...props} />;
}

function ConsistencyHeatmap({
  className,
  contentContainerClassName,
  ...props
}: ComponentProps<typeof ScrollView>) {
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      className={cn('grow-0 rounded-xl border border-border bg-card', className)}
      contentContainerClassName={cn('gap-1 p-5', contentContainerClassName)}
      {...props}
    />
  );
}

function ConsistencyMonth({ className, ...props }: ConsistencyViewProps) {
  return <View className={cn('gap-1.5', className)} {...props} />;
}

function ConsistencyMonthWeeks({ className, ...props }: ConsistencyViewProps) {
  return <View className={cn('flex-row gap-1', className)} {...props} />;
}

function ConsistencyMonthWeek({ className, ...props }: ConsistencyViewProps) {
  return <View className={cn('gap-1', className)} {...props} />;
}

export {
  ConsistencyDay,
  ConsistencyHeatmap,
  ConsistencyLabel,
  ConsistencyMonth,
  ConsistencyMonthWeek,
  ConsistencyMonthWeeks,
  ConsistencySquare,
  ConsistencyWeek,
  type ConsistencyStatus,
};
