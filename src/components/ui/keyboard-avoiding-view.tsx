import type { ComponentProps } from 'react';
import { KeyboardAvoidingView as ControllerKeyboardAvoidingView } from 'react-native-keyboard-controller';
import { withUniwind } from 'uniwind';

const StyledKeyboardAvoidingView = withUniwind(ControllerKeyboardAvoidingView);

function KeyboardAvoidingView(props: ComponentProps<typeof StyledKeyboardAvoidingView>) {
  return <StyledKeyboardAvoidingView behavior="padding" {...props} />;
}

export { KeyboardAvoidingView };
