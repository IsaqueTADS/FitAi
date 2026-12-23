import { cva, type VariantProps } from 'class-variance-authority';
import type { ComponentProps } from 'react';
import { View } from 'react-native';

import { Icon, type IconProps } from '@/components/ui/icon';
import { TextClassContext } from '@/components/ui/text';
import { cn } from '@/lib/utils';

const badgeVariants = cva('h-6 flex-row items-center gap-1 self-start rounded-full px-2.5', {
  variants: {
    variant: {
      default: 'bg-primary',
      muted: 'bg-muted',
      subtle: 'bg-foreground/8',
      overlay: 'bg-white/16',
    },
  },
  defaultVariants: {
    variant: 'default',
  },
});

const badgeTextVariants = cva('font-sans-semibold text-xs uppercase', {
  variants: {
    variant: {
      default: 'text-primary-foreground',
      muted: 'text-muted-foreground',
      subtle: 'text-foreground',
      overlay: 'text-white',
    },
  },
  defaultVariants: {
    variant: 'default',
  },
});

type BadgeProps = ComponentProps<typeof View> & VariantProps<typeof badgeVariants>;

function Badge({ className, variant, ...props }: BadgeProps) {
  return (
    <TextClassContext value={badgeTextVariants({ variant })}>
      <View className={cn(badgeVariants({ variant }), className)} {...props} />
    </TextClassContext>
  );
}

function BadgeIcon({ className, ...props }: IconProps) {
  return <Icon className={cn('size-3.5', className)} {...props} />;
}

export { Badge, BadgeIcon, badgeTextVariants, badgeVariants, type BadgeProps };
