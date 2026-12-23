import { cva, type VariantProps } from 'class-variance-authority';
import { createContext, use, type ComponentProps } from 'react';
import { Text as NativeText } from 'react-native';

import { cn } from '@/lib/utils';

const TextClassContext = createContext<string | undefined>(undefined);

const textVariants = cva('font-sans text-sm text-foreground', {
  variants: {
    variant: {
      default: '',
      hero: 'text-center font-sans-semibold text-3xl',
      title: 'font-sans-semibold text-2xl',
      heading: 'font-sans-semibold text-lg',
      label: 'font-sans-semibold text-base',
      caption: 'text-xs text-muted-foreground',
    },
  },
  defaultVariants: {
    variant: 'default',
  },
});

type TextProps = ComponentProps<typeof NativeText> & VariantProps<typeof textVariants>;

function Text({ className, variant, ...props }: TextProps) {
  const inheritedClassName = use(TextClassContext);

  return (
    <NativeText
      className={cn(textVariants({ variant }), inheritedClassName, className)}
      {...props}
    />
  );
}

export { Text, TextClassContext, textVariants, type TextProps };
