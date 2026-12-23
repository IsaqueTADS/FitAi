import { Flame } from 'lucide-react-native';
import type { ComponentProps } from 'react';
import { View } from 'react-native';

import { Icon, type IconProps } from '@/components/ui/icon';
import { Image, type ImageProps } from '@/components/ui/image';
import { Text, type TextProps } from '@/components/ui/text';
import { cn } from '@/lib/utils';

type StreakViewProps = ComponentProps<typeof View>;
type StreakIconProps = Omit<IconProps, 'as'>;

function StreakCounter({ className, ...props }: StreakViewProps) {
  return (
    <View
      className={cn('flex-row items-center gap-2 rounded-xl bg-streak px-5', className)}
      {...props}
    />
  );
}

function StreakCounterIcon({ className, ...props }: StreakIconProps) {
  return <Icon as={Flame} className={cn('text-streak-foreground', className)} {...props} />;
}

function StreakCounterValue(props: TextProps) {
  return <Text variant="label" {...props} />;
}

function StreakBanner({ className, ...props }: StreakViewProps) {
  return (
    <View
      className={cn(
        'items-center gap-3 overflow-hidden rounded-xl bg-streak-foreground px-5 py-10',
        className,
      )}
      {...props}
    />
  );
}

function StreakBannerImage({ className, ...props }: ImageProps) {
  return <Image className={cn('absolute inset-0', className)} {...props} />;
}

function StreakBannerIcon({ className, ...props }: StreakIconProps) {
  return (
    <View className="rounded-full border border-white/12 bg-white/12 p-3">
      <Icon as={Flame} className={cn('size-8 text-white', className)} {...props} />
    </View>
  );
}

function StreakBannerHeading({ className, ...props }: StreakViewProps) {
  return <View className={cn('items-center gap-1', className)} {...props} />;
}

function StreakBannerValue({ className, ...props }: TextProps) {
  return (
    <Text className={cn('font-sans-semibold text-5xl text-white', className)} {...props} />
  );
}

function StreakBannerLabel({ className, ...props }: TextProps) {
  return <Text className={cn('text-base text-white/60', className)} {...props} />;
}

export {
  StreakBanner,
  StreakBannerHeading,
  StreakBannerIcon,
  StreakBannerImage,
  StreakBannerLabel,
  StreakBannerValue,
  StreakCounter,
  StreakCounterIcon,
  StreakCounterValue,
};
