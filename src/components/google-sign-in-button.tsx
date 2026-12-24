import { View } from 'react-native';

import { GoogleIcon } from '@/components/google-icon';
import { Button } from '@/components/ui/button';
import { Spinner } from '@/components/ui/spinner';
import { Text } from '@/components/ui/text';
import { useGoogleSignIn } from '@/hooks/use-google-sign-in';
import { useSession } from '@/hooks/use-session';

function GoogleSignInButton() {
  const { mutate, isPending, isError, isSuccess } = useGoogleSignIn();
  const { isLoading, hasError: hasSessionError } = useSession();
  const isBusy = isPending || isLoading;
  const hasFailed = !isBusy && (isError || (isSuccess && hasSessionError));

  return (
    <View className="items-center gap-3">
      <Button
        variant="inverse"
        disabled={isBusy}
        accessibilityState={{ disabled: isBusy, busy: isBusy }}
        onPress={() => mutate()}
      >
        {isBusy ? <Spinner size={16} colorClassName="accent-black" /> : <GoogleIcon />}
        <Text>Fazer login com Google</Text>
      </Button>
      {hasFailed && (
        <Text accessibilityRole="alert" className="text-center text-white">
          Não foi possível entrar. Verifique sua conexão e tente novamente.
        </Text>
      )}
    </View>
  );
}

export { GoogleSignInButton };
