import '@/global.css';

import { Anton_400Regular } from '@expo-google-fonts/anton/400Regular';
import { InterTight_400Regular } from '@expo-google-fonts/inter-tight/400Regular';
import { InterTight_500Medium } from '@expo-google-fonts/inter-tight/500Medium';
import { InterTight_600SemiBold } from '@expo-google-fonts/inter-tight/600SemiBold';
import { QueryClientProvider } from '@tanstack/react-query';
import { useFonts } from 'expo-font';
import { Stack } from 'expo-router';
import { DefaultTheme, ThemeProvider } from 'expo-router/react-navigation';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import { useEffect, useState } from 'react';
import { KeyboardProvider } from 'react-native-keyboard-controller';
import { SafeAreaListener } from 'react-native-safe-area-context';
import { Uniwind, useCSSVariable } from 'uniwind';

import { useSession } from '@/hooks/use-session';
import { queryClient } from '@/lib/query-client';

SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const [fontsLoaded, fontsError] = useFonts({
    Anton_400Regular,
    InterTight_400Regular,
    InterTight_500Medium,
    InterTight_600SemiBold,
  });
  const background = String(useCSSVariable('--color-background'));
  const { isSignedIn, isRestoring } = useSession();
  const [hasRestoredSession, setHasRestoredSession] = useState(false);
  const isReady = hasRestoredSession && (fontsLoaded || fontsError !== null);

  if (!hasRestoredSession && !isRestoring) {
    setHasRestoredSession(true);
  }

  useEffect(() => {
    if (isReady) {
      SplashScreen.hide();
    }
  }, [isReady]);

  if (!isReady) {
    return null;
  }

  return (
    <QueryClientProvider client={queryClient}>
      <SafeAreaListener onChange={({ insets }) => Uniwind.updateInsets(insets)}>
        <KeyboardProvider>
          <ThemeProvider
            value={{ ...DefaultTheme, colors: { ...DefaultTheme.colors, background } }}
          >
            <StatusBar style="auto" />
            <Stack screenOptions={{ headerShown: false }}>
              <Stack.Protected guard={isSignedIn} redirectTo="login">
                <Stack.Screen name="(tabs)" />
                <Stack.Screen name="onboarding" options={{ animation: 'fade' }} />
                <Stack.Screen
                  name="chat"
                  options={{ presentation: 'transparentModal', animation: 'fade' }}
                />
                <Stack.Screen name="train-data" />
                <Stack.Screen name="workout-plans/index" />
                <Stack.Screen name="workout-plans/[workoutPlanId]/index" />
                <Stack.Screen name="workout-plans/[workoutPlanId]/days/[workoutDayId]" />
              </Stack.Protected>
              <Stack.Protected guard={!isSignedIn} redirectTo="(tabs)">
                <Stack.Screen name="login" options={{ animation: 'fade' }} />
              </Stack.Protected>
            </Stack>
          </ThemeProvider>
        </KeyboardProvider>
      </SafeAreaListener>
    </QueryClientProvider>
  );
}
