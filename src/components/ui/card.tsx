import type { ComponentProps } from 'react';
import { View } from 'react-native';

import { Text, type TextProps } from '@/components/ui/text';
import { cn } from '@/lib/utils';

type CardProps = ComponentProps<typeof View>;

function Card({ className, ...props }: CardProps) {
  return (
    <View className={cn('gap-3 rounded-xl border border-border bg-card p-5', className)} {...props} />
  );
}

function CardHeader({ className, ...props }: CardProps) {
  return (
    <View className={cn('flex-row items-center justify-between gap-3', className)} {...props} />
  );
}

function CardTitle({ className, ...props }: TextProps) {
  return <Text variant="label" className={cn('shrink text-card-foreground', className)} {...props} />;
}

function CardContent({ className, ...props }: CardProps) {
  return <View className={cn('gap-3', className)} {...props} />;
}

export { Card, CardContent, CardHeader, CardTitle, type CardProps };
