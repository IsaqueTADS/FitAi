import type { ComponentProps } from 'react';
import { Pressable, View } from 'react-native';

import { Text, TextClassContext, type TextProps } from '@/components/ui/text';
import { cn } from '@/lib/utils';

type SectionProps = ComponentProps<typeof View>;

function Section({ className, ...props }: SectionProps) {
  return <View className={cn('gap-3 px-5 pt-5', className)} {...props} />;
}

function SectionHeader({ className, ...props }: SectionProps) {
  return (
    <View className={cn('flex-row items-center justify-between gap-3', className)} {...props} />
  );
}

function SectionTitle({ className, ...props }: TextProps) {
  return (
    <Text
      accessibilityRole="header"
      variant="heading"
      className={cn('shrink', className)}
      {...props}
    />
  );
}

function SectionAction({ className, ...props }: ComponentProps<typeof Pressable>) {
  return (
    <TextClassContext value="text-xs text-primary">
      <Pressable
        accessibilityRole="button"
        hitSlop={12}
        className={cn('active:opacity-70', className)}
        {...props}
      />
    </TextClassContext>
  );
}

export { Section, SectionAction, SectionHeader, SectionTitle };
