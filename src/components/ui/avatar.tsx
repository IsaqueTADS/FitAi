import type { ComponentProps } from 'react';
import { View } from 'react-native';

import { Image, type ImageProps } from '@/components/ui/image';
import { Text, type TextProps } from '@/components/ui/text';
import { cn } from '@/lib/utils';

function Avatar({ className, ...props }: ComponentProps<typeof View>) {
  return (
    <View
      className={cn(
        'size-13 items-center justify-center overflow-hidden rounded-full bg-muted',
        className,
      )}
      {...props}
    />
  );
}

function AvatarImage({ className, ...props }: ImageProps) {
  return <Image className={cn('absolute inset-0 z-10', className)} {...props} />;
}

function AvatarFallback({ className, ...props }: TextProps) {
  return (
    <Text variant="heading" className={cn('text-muted-foreground', className)} {...props} />
  );
}

export { Avatar, AvatarFallback, AvatarImage };
