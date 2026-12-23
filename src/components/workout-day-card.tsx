import type { ComponentProps } from 'react';
import { View } from 'react-native';

import { Icon, type IconProps } from '@/components/ui/icon';
import { Image, type ImageProps } from '@/components/ui/image';
import { Text, TextClassContext, type TextProps } from '@/components/ui/text';
import { cn } from '@/lib/utils';

type WorkoutDayCardProps = ComponentProps<typeof View>;

function WorkoutDayCard({ className, ...props }: WorkoutDayCardProps) {
  return (
    <View
      className={cn(
        'h-50 justify-between overflow-hidden rounded-xl bg-foreground p-5',
        className,
      )}
      {...props}
    />
  );
}

function WorkoutDayCardImage({ className, ...props }: ImageProps) {
  return (
    <>
      <Image className={cn('absolute inset-0', className)} {...props} />
      <View className="pointer-events-none absolute inset-0 bg-black/40" />
    </>
  );
}

function WorkoutDayCardFooter({ className, ...props }: WorkoutDayCardProps) {
  return <View className={cn('flex-row items-end justify-between gap-3', className)} {...props} />;
}

function WorkoutDayCardContent({ className, ...props }: WorkoutDayCardProps) {
  return <View className={cn('shrink gap-2', className)} {...props} />;
}

function WorkoutDayCardTitle({ className, ...props }: TextProps) {
  return <Text variant="title" className={cn('text-white', className)} {...props} />;
}

function WorkoutDayCardDetails({ className, ...props }: WorkoutDayCardProps) {
  return <View className={cn('flex-row gap-2', className)} {...props} />;
}

function WorkoutDayCardDetail({ className, ...props }: WorkoutDayCardProps) {
  return (
    <TextClassContext value="text-xs text-white/70">
      <View className={cn('flex-row items-center gap-1', className)} {...props} />
    </TextClassContext>
  );
}

function WorkoutDayCardDetailIcon({ className, ...props }: IconProps) {
  return <Icon className={cn('size-3.5', className)} {...props} />;
}

function RestDayCard({ className, ...props }: WorkoutDayCardProps) {
  return (
    <View
      className={cn('h-27.5 justify-between rounded-xl bg-muted p-5', className)}
      {...props}
    />
  );
}

function RestDayCardContent({ className, ...props }: WorkoutDayCardProps) {
  return <View className={cn('flex-row items-center gap-2', className)} {...props} />;
}

function RestDayCardTitle(props: TextProps) {
  return <Text variant="title" {...props} />;
}

export {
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
};
