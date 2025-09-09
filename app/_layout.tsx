import { DarkTheme, DefaultTheme, ThemeProvider } from '@react-navigation/native';
import { useFonts } from 'expo-font';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import 'react-native-reanimated';
import { PostHogProvider, PostHogSurveyProvider } from 'posthog-react-native'
import { useEffect, useState } from 'react';

import { useColorScheme } from '@/hooks/useColorScheme';

const posthogOptions = {
  host: "https://eu.i.posthog.com",
  debug: true
}

export default function RootLayout() {
  const colorScheme = useColorScheme();
  const [loaded] = useFonts({
    SpaceMono: require('../assets/fonts/SpaceMono-Regular.ttf'),
  });

  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  if (!loaded || !isClient) {
    // Async font loading only occurs in development.
    return null;
  }

  return (
    <PostHogProvider 
      apiKey="phc_AhTiPiOFvVRSzrQFgubb80YGueZQ2oenhFYCA0bxJ0j" 
      options={posthogOptions}
    >
      <PostHogSurveyProvider>
        <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
          <Stack>
            <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
            <Stack.Screen name="+not-found" />
          </Stack>
          <StatusBar style="auto" />
        </ThemeProvider>
      </PostHogSurveyProvider>
    </PostHogProvider>
  );
}
