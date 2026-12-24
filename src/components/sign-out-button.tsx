import { LogOut } from 'lucide-react-native';

import { Button } from '@/components/ui/button';
import { Icon } from '@/components/ui/icon';
import { Text } from '@/components/ui/text';
import { useSignOut } from '@/hooks/use-sign-out';

function SignOutButton() {
  const { mutate, isPending } = useSignOut();

  return (
    <Button variant="destructive" disabled={isPending} onPress={() => mutate()}>
      <Text className="text-base">Sair da conta</Text>
      <Icon as={LogOut} className="size-4" />
    </Button>
  );
}

export { SignOutButton };
