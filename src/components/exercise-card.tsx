import { CircleQuestionMark } from 'lucide-react-native';
import type { ComponentProps } from 'react';
import { Pressable, View } from 'react-native';

import { Badge, type BadgeProps } from '@/components/ui/badge';
import { Card, CardHeader, CardTitle, type CardProps } from '@/components/ui/card';
import { Icon } from '@/components/ui/icon';
import type { TextProps } from '@/components/ui/text';
import { cn } from '@/lib/utils';

function ExerciseCard(props: CardProps) {
  return <Card {...props} />;
}

function ExerciseCardHeader(props: CardProps) {
  return <CardHeader {...props} />;
}

function ExerciseCardTitle(props: TextProps) {
  return <CardTitle {...props} />;
}

function ExerciseCardHelp({ className, ...props }: ComponentProps<typeof Pressable>) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel="Como executar o exercício"
      hitSlop={12}
      className={cn('active:opacity-70', className)}
      {...props}
    >
      <Icon as={CircleQuestionMark} className="text-muted-foreground" />
    </Pressable>
  );
}

function ExerciseCardDetails({ className, ...props }: ComponentProps<typeof View>) {
  return <View className={cn('flex-row flex-wrap gap-1.5', className)} {...props} />;
}

function ExerciseCardDetail(props: Omit<BadgeProps, 'variant'>) {
  return <Badge variant="muted" {...props} />;
}

export {
  ExerciseCard,
  ExerciseCardDetail,
  ExerciseCardDetails,
  ExerciseCardHeader,
  ExerciseCardHelp,
  ExerciseCardTitle,
};
