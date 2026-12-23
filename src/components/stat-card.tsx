import type { ComponentProps } from 'react';
import { View } from 'react-native';

import { Icon, type IconProps } from '@/components/ui/icon';
import { Text, type TextProps } from '@/components/ui/text';
import { cn } from '@/lib/utils';

type StatCardProps = ComponentProps<typeof View>;

function StatCard({ className, ...props }: StatCardProps) {
  return (
    <View className={cn('items-center gap-5 rounded-xl bg-primary/8 p-5', className)} {...props} />
  );
}

function StatCardIcon({ className, ...props }: IconProps) {
  return (
    <View className="rounded-full bg-primary/8 p-2.25">
      <Icon className={cn('size-4 text-primary', className)} {...props} />
    </View>
  );
}

function StatCardContent({ className, ...props }: StatCardProps) {
  return <View className={cn('items-center gap-1.5', className)} {...props} />;
}

function StatCardValue(props: TextProps) {
  return <Text variant="title" {...props} />;
}

function StatCardLabel(props: TextProps) {
  return <Text variant="caption" {...props} />;
}

export { StatCard, StatCardContent, StatCardIcon, StatCardLabel, StatCardValue };
