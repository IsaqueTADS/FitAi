import { ChevronLeft } from 'lucide-react-native';
import type { ComponentProps } from 'react';
import { Pressable, View } from 'react-native';

import { Icon } from '@/components/ui/icon';
import { Text, type TextProps } from '@/components/ui/text';
import { cn } from '@/lib/utils';

function ScreenHeader({ className, children, ...props }: ComponentProps<typeof View>) {
  return (
    <View className={cn('bg-background pt-safe', className)} {...props}>
      <View className="h-14 flex-row items-center px-5">{children}</View>
    </View>
  );
}

function ScreenHeaderBack({ className, ...props }: ComponentProps<typeof Pressable>) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel="Voltar"
      hitSlop={12}
      className={cn('z-10 active:opacity-70', className)}
      {...props}
    >
      <Icon as={ChevronLeft} className="size-6" />
    </Pressable>
  );
}

function ScreenHeaderTitle({ className, ...props }: TextProps) {
  return (
    <Text
      accessibilityRole="header"
      variant="heading"
      numberOfLines={1}
      className={cn('absolute inset-x-14 text-center', className)}
      {...props}
    />
  );
}

export { ScreenHeader, ScreenHeaderBack, ScreenHeaderTitle };
