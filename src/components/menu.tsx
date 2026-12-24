import { ChevronRight } from 'lucide-react-native';
import type { ComponentProps } from 'react';
import { Pressable } from 'react-native';

import { Icon, type IconProps } from '@/components/ui/icon';
import { Text, type TextProps } from '@/components/ui/text';
import { cn } from '@/lib/utils';

function MenuItem({ className, ...props }: ComponentProps<typeof Pressable>) {
  return (
    <Pressable
      accessibilityRole="button"
      className={cn(
        'flex-row items-center gap-3 rounded-xl border border-border bg-card p-4 active:opacity-70',
        className,
      )}
      {...props}
    />
  );
}

function MenuItemIcon({ className, ...props }: IconProps) {
  return <Icon className={cn('text-primary', className)} {...props} />;
}

function MenuItemLabel({ className, ...props }: TextProps) {
  return <Text variant="label" className={cn('flex-1', className)} {...props} />;
}

function MenuItemChevron() {
  return <Icon as={ChevronRight} className="text-muted-foreground" />;
}

export { MenuItem, MenuItemChevron, MenuItemIcon, MenuItemLabel };
