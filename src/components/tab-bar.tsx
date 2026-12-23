import type { TabTriggerSlotProps } from 'expo-router/ui';
import type { ComponentProps } from 'react';
import { Pressable, View } from 'react-native';

import { TextClassContext } from '@/components/ui/text';
import { cn } from '@/lib/utils';

type TabBarItemProps = ComponentProps<typeof Pressable> & Pick<TabTriggerSlotProps, 'isFocused'>;

function TabBar({ className, ...props }: ComponentProps<typeof View>) {
  return (
    <View
      accessibilityRole="tablist"
      className={cn(
        'flex-row items-center justify-center gap-6 rounded-t-2xl border border-border bg-background px-6 pt-4 pb-safe-offset-4',
        className,
      )}
      {...props}
    />
  );
}

function TabBarItem({ className, isFocused = false, ...props }: TabBarItemProps) {
  return (
    <TextClassContext value={cn('size-6', isFocused ? 'text-foreground' : 'text-muted-foreground')}>
      <Pressable
        accessibilityRole="tab"
        accessibilityState={{ selected: isFocused }}
        className={cn('size-12 items-center justify-center active:opacity-70', className)}
        {...props}
      />
    </TextClassContext>
  );
}

function TabBarAction({ className, ...props }: ComponentProps<typeof Pressable>) {
  return (
    <TextClassContext value="size-6 text-primary-foreground">
      <Pressable
        accessibilityRole="button"
        className={cn(
          'size-14 items-center justify-center rounded-full bg-primary active:opacity-80',
          className,
        )}
        {...props}
      />
    </TextClassContext>
  );
}

export { TabBar, TabBarAction, TabBarItem };
