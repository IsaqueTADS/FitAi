import { StatusBar } from 'expo-status-bar';
import { View } from 'react-native';

import { GoogleSignInButton } from '@/components/google-sign-in-button';
import { Logo } from '@/components/logo';
import { Image } from '@/components/ui/image';
import { Text } from '@/components/ui/text';

export default function LoginScreen() {
  return (
    <View className="flex-1 bg-black">
      <StatusBar style="light" />
      <Image className="absolute inset-0" source={require('@/assets/images/login-background.webp')} />
      <View className="flex-1 items-center pt-safe-offset-4">
        <Logo size="lg" className="text-white" />
      </View>
      <View className="items-center gap-15 rounded-t-2xl bg-primary px-5 pt-12 pb-safe-offset-6">
        <View className="items-center gap-6">
          <Text accessibilityRole="header" variant="hero" className="text-white">
            O app que vai transformar a forma como você treina.
          </Text>
          <GoogleSignInButton />
        </View>
        <Text className="text-center text-xs text-white/70">
          ©2026 Copyright FitAi Pro. Todos os direitos reservados
        </Text>
      </View>
    </View>
  );
}
