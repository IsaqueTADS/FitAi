import type { ComponentProps, ReactNode } from 'react';
import { View } from 'react-native';

import { Button } from '@/components/ui/button';
import { Spinner } from '@/components/ui/spinner';
import { Text } from '@/components/ui/text';
import { cn } from '@/lib/utils';

type ScreenStateProps = ComponentProps<typeof View>;

function ScreenState({ className, ...props }: ScreenStateProps) {
  return (
    <View
      className={cn('min-h-80 flex-1 items-center justify-center gap-5 px-5', className)}
      {...props}
    />
  );
}

function ScreenLoading(props: ScreenStateProps) {
  return (
    <ScreenState {...props}>
      <Spinner size="large" />
    </ScreenState>
  );
}

function ScreenError({
  message,
  onRetry,
  children,
  ...props
}: ScreenStateProps & { message: string; onRetry: () => void; children?: ReactNode }) {
  return (
    <ScreenState {...props}>
      <Text accessibilityRole="alert" className="text-center text-muted-foreground">
        {message}
      </Text>
      <Button variant="outline" onPress={onRetry}>
        <Text>Tentar novamente</Text>
      </Button>
      {children}
    </ScreenState>
  );
}

export { ScreenError, ScreenLoading, ScreenState };
