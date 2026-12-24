import { useIsFocused } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useState, type ComponentProps } from 'react';
import { ScrollView, View } from 'react-native';

import { cn } from '@/lib/utils';

const LIGHT_STATUS_BAR_MAX_OFFSET = 240;

type BannerScrollViewProps = Omit<ComponentProps<typeof ScrollView>, 'onScroll'>;

function BannerScrollView({ className, children, ...props }: BannerScrollViewProps) {
  const isFocused = useIsFocused();
  const [isOverBanner, setIsOverBanner] = useState(true);

  return (
    <>
      {isFocused && isOverBanner && <StatusBar style="light" />}
      <ScrollView
        className={cn('flex-1 bg-background', className)}
        onScroll={({ nativeEvent }) =>
          setIsOverBanner(nativeEvent.contentOffset.y < LIGHT_STATUS_BAR_MAX_OFFSET)
        }
        {...props}
      >
        {children}
      </ScrollView>
      {!isOverBanner && (
        <View className="pointer-events-none absolute inset-x-0 top-0 bg-background pt-safe" />
      )}
    </>
  );
}

export { BannerScrollView };
