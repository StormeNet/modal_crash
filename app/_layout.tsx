import { Colors } from '@/constants/Colors';
import { useColorScheme } from '@/hooks/useColorScheme';
import { DarkTheme, DefaultTheme, ThemeProvider } from '@react-navigation/native';
import { useFonts } from 'expo-font';
import { Stack } from 'expo-router';
import React from 'react';
import { SystemBars } from 'react-native-edge-to-edge';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { MagicModalPortal } from 'react-native-magic-modal';

export default function RootLayout() {
  const colorScheme = useColorScheme();
  const [fontsLoaded] = useFonts({
    SpaceMono: require('../assets/fonts/SpaceMono-Regular.ttf'),
  });

  if (!fontsLoaded) {
    // Async font loading only occurs in development.
    return null;
  }

  // Get theme-aware colors
  const currentColors = Colors[colorScheme ?? 'light'];

  // Create custom navigation themes with our app colors
  const customDarkTheme = {
    ...DarkTheme,
    colors: {
      ...DarkTheme.colors,
      background: currentColors.background,
      card: currentColors.surface,
    },
  };

  const customLightTheme = {
    ...DefaultTheme,
    colors: {
      ...DefaultTheme.colors,
      background: currentColors.background,
      card: currentColors.surface,
    },
  };

  function NavigationStack() {
    return (
      <>
        <Stack
          screenOptions={{
            contentStyle: { backgroundColor: '#000' },
            headerStyle: { backgroundColor: '#000' },
            headerTintColor: currentColors.text,
          }}
        >
          <Stack.Screen
            name="index"
            options={{
              title: 'Home',
              headerShown: false,
            }}
          />
          <Stack.Screen
            name="about"
            options={{
              title: 'Scan History',
              headerShown: true,
              headerStyle: {
                backgroundColor: currentColors.surface,
              },
              headerTintColor: currentColors.text,
              headerTitleStyle: {
                fontWeight: '600',
              },
            }}
          />
          <Stack.Screen name="+not-found" />
        </Stack>
        <SystemBars style={'light'} />
      </>
    );
  }

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
          <ThemeProvider value={colorScheme === 'dark' ? customDarkTheme : customLightTheme}>
            <NavigationStack />
            {/* Magic Modal Portal for enhanced modal management */}
            <MagicModalPortal />
          </ThemeProvider>
    </GestureHandlerRootView>
  );
}
