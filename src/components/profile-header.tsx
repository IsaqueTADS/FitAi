import type { ComponentProps } from 'react';
import { View } from 'react-native';

import { Text, type TextProps } from '@/components/ui/text';
import { cn } from '@/lib/utils';

type ProfileHeaderProps = ComponentProps<typeof View>;

function ProfileHeader({ className, ...props }: ProfileHeaderProps) {
  return <View className={cn('flex-row items-center gap-3', className)} {...props} />;
}

function ProfileHeaderContent({ className, ...props }: ProfileHeaderProps) {
  return <View className={cn('shrink gap-1.5', className)} {...props} />;
}

function ProfileHeaderName({ className, ...props }: TextProps) {
  return <Text variant="heading" className={cn('leading-[1.05]', className)} {...props} />;
}

function ProfileHeaderDescription({ className, ...props }: TextProps) {
  return <Text className={cn('text-foreground/70', className)} {...props} />;
}

export { ProfileHeader, ProfileHeaderContent, ProfileHeaderDescription, ProfileHeaderName };
