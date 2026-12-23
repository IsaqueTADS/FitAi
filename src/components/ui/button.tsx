import { cva, type VariantProps } from 'class-variance-authority';
import type { ComponentProps } from 'react';
import { Pressable } from 'react-native';

import { TextClassContext } from '@/components/ui/text';
import { cn } from '@/lib/utils';

const buttonVariants = cva(
  'flex-row items-center justify-center gap-2 rounded-full active:opacity-80 disabled:opacity-50',
  {
    variants: {
      variant: {
        default: 'bg-primary',
        inverse: 'bg-white',
        outline: 'border border-border bg-background',
        ghost: 'bg-transparent',
        destructive: 'bg-transparent',
      },
      size: {
        default: 'h-9.5 px-6',
        sm: 'h-7.5 px-4',
        icon: 'size-10.5',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
    },
  },
);

const buttonTextVariants = cva('font-sans-semibold text-sm', {
  variants: {
    variant: {
      default: 'text-primary-foreground',
      inverse: 'text-black',
      outline: 'text-foreground',
      ghost: 'text-foreground',
      destructive: 'text-destructive',
    },
  },
  defaultVariants: {
    variant: 'default',
  },
});

type ButtonProps = ComponentProps<typeof Pressable> & VariantProps<typeof buttonVariants>;

function Button({ className, variant, size, ...props }: ButtonProps) {
  return (
    <TextClassContext value={buttonTextVariants({ variant })}>
      <Pressable
        accessibilityRole="button"
        hitSlop={8}
        className={cn(buttonVariants({ variant, size }), className)}
        {...props}
      />
    </TextClassContext>
  );
}

export { Button, buttonTextVariants, buttonVariants, type ButtonProps };
