import type { ComponentProps } from 'react';
import { TextInput } from 'react-native';

import { cn } from '@/lib/utils';

type InputProps = ComponentProps<typeof TextInput>;

function Input({ className, ...props }: InputProps) {
  return (
    <TextInput
      className={cn(
        'h-10.5 rounded-full border border-input bg-secondary px-4 py-0 font-sans text-sm text-foreground focus:border-ring disabled:opacity-50',
        className,
      )}
      placeholderTextColorClassName="accent-muted-foreground"
      selectionColorClassName="accent-primary"
      {...props}
    />
  );
}

export { Input, type InputProps };
