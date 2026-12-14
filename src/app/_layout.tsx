import { useFonts } from 'expo-font';
import { Stack } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import { useEffect } from 'react';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { PlanProvider, usePlan } from '@/state/plan-context';
import { colors } from '@/theme';

SplashScreen.preventAutoHideAsync().catch(() => undefined);

function RootNavigator({ fontsReady }: { fontsReady: boolean }) {
  const { hydrated } = usePlan();

  useEffect(() => {
    if (fontsReady && hydrated) {
      SplashScreen.hideAsync().catch(() => undefined);
    }
  }, [fontsReady, hydrated]);

  if (!fontsReady || !hydrated) {
    return null;
  }

  return (
    <>
      <StatusBar style="light" />
      <Stack
        screenOptions={{
          headerShown: false,
          contentStyle: { backgroundColor: colors.forest },
          animation: 'slide_from_right',
        }}
      >
        <Stack.Screen name="index" options={{ animation: 'fade' }} />
      </Stack>
    </>
  );
}

export default function RootLayout() {
  const [fontsLoaded, fontError] = useFonts({
    Cinzel_400Regular: require('@expo-google-fonts/cinzel/400Regular/Cinzel_400Regular.ttf'),
    Cinzel_600SemiBold: require('@expo-google-fonts/cinzel/600SemiBold/Cinzel_600SemiBold.ttf'),
    Cinzel_700Bold: require('@expo-google-fonts/cinzel/700Bold/Cinzel_700Bold.ttf'),
    EBGaramond_400Regular: require('@expo-google-fonts/eb-garamond/400Regular/EBGaramond_400Regular.ttf'),
    EBGaramond_400Regular_Italic: require('@expo-google-fonts/eb-garamond/400Regular_Italic/EBGaramond_400Regular_Italic.ttf'),
    EBGaramond_600SemiBold: require('@expo-google-fonts/eb-garamond/600SemiBold/EBGaramond_600SemiBold.ttf'),
    PinyonScript_400Regular: require('@expo-google-fonts/pinyon-script/400Regular/PinyonScript_400Regular.ttf'),
  });

  if (fontError) {
    console.warn('Falha ao carregar as fontes; usando fontes do sistema.', fontError);
  }

  return (
    <SafeAreaProvider>
      <PlanProvider>
        <RootNavigator fontsReady={fontsLoaded || Boolean(fontError)} />
      </PlanProvider>
    </SafeAreaProvider>
  );
}
