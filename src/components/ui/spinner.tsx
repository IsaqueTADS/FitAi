import type { ComponentProps } from 'react';
import { ActivityIndicator } from 'react-native';

type SpinnerProps = ComponentProps<typeof ActivityIndicator>;

function Spinner({ colorClassName = 'accent-primary', ...props }: SpinnerProps) {
  return (
    <ActivityIndicator
      accessibilityLabel="Carregando"
      colorClassName={colorClassName}
      {...props}
    />
  );
}

export { Spinner, type SpinnerProps };
