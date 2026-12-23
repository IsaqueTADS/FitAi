import type { ComponentProps } from 'react';
import { View } from 'react-native';

import { Image, type ImageProps } from '@/components/ui/image';
import { Text, type TextProps } from '@/components/ui/text';
import { cn } from '@/lib/utils';

type BannerProps = ComponentProps<typeof View>;

function Banner({ className, ...props }: BannerProps) {
  return (
    <View
      className={cn(
        'min-h-74 justify-between overflow-hidden rounded-b-2xl bg-black px-5 pt-safe-offset-5 pb-10',
        className,
      )}
      {...props}
    />
  );
}

function BannerImage({ className, ...props }: ImageProps) {
  return (
    <>
      <Image className={cn('absolute inset-0', className)} {...props} />
      <View className="pointer-events-none absolute inset-0 bg-linear-to-bl from-black/0 from-30% to-black" />
    </>
  );
}

function BannerFooter({ className, ...props }: BannerProps) {
  return <View className={cn('flex-row items-end justify-between gap-3', className)} {...props} />;
}

function BannerHeading({ className, ...props }: BannerProps) {
  return <View className={cn('shrink gap-1.5', className)} {...props} />;
}

function BannerTitle({ className, ...props }: TextProps) {
  return <Text variant="title" className={cn('text-white', className)} {...props} />;
}

function BannerDescription({ className, ...props }: TextProps) {
  return <Text className={cn('text-white/70', className)} {...props} />;
}

export { Banner, BannerDescription, BannerFooter, BannerHeading, BannerImage, BannerTitle };
