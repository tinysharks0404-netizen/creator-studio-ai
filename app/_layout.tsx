import { Stack, usePathname } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { useFonts } from 'expo-font';
import { StatusBar } from 'expo-status-bar';
import { useEffect } from 'react';
import { Platform, StyleSheet, View } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { BottomNavigation } from '@/components/BottomNavigation';
import { MobileTopBar } from '@/components/MobileTopBar';
import { Sidebar } from '@/components/Sidebar';
import { colors } from '@/constants/Colors';
import { useBreakpoint } from '@/hooks/useBreakpoint';

SplashScreen.preventAutoHideAsync().catch(() => {
  /* The splash screen can already be hidden on fast reloads. */
});

const screens = [
  { name: 'index', title: 'Creator Studio AI — Create smarter. Grow faster.' },
  { name: 'dashboard', title: 'Dashboard · Creator Studio AI' },
  { name: 'caption', title: 'Caption Generator · Creator Studio AI' },
  { name: 'hashtags', title: 'Hashtag Generator · Creator Studio AI' },
  { name: 'reel-script', title: 'Reel Script Generator · Creator Studio AI' },
  { name: 'business', title: 'Business Marketing · Creator Studio AI' },
  { name: 'calendar', title: 'Content Calendar · Creator Studio AI' },
  { name: 'pricing', title: 'Pricing · Creator Studio AI' },
  { name: 'profile', title: 'Profile & Settings · Creator Studio AI' },
] as const;

export default function RootLayout() {
  const [fontsLoaded, fontError] = useFonts({
    Inter_400Regular: require('@expo-google-fonts/inter/400Regular/Inter_400Regular.ttf'),
    Inter_500Medium: require('@expo-google-fonts/inter/500Medium/Inter_500Medium.ttf'),
    Inter_600SemiBold: require('@expo-google-fonts/inter/600SemiBold/Inter_600SemiBold.ttf'),
    SpaceGrotesk_500Medium: require('@expo-google-fonts/space-grotesk/500Medium/SpaceGrotesk_500Medium.ttf'),
    SpaceGrotesk_600SemiBold: require('@expo-google-fonts/space-grotesk/600SemiBold/SpaceGrotesk_600SemiBold.ttf'),
    SpaceGrotesk_700Bold: require('@expo-google-fonts/space-grotesk/700Bold/SpaceGrotesk_700Bold.ttf'),
  });

  useEffect(() => {
    if (fontsLoaded || fontError) {
      SplashScreen.hideAsync().catch(() => {});
    }
  }, [fontsLoaded, fontError]);

  if (!fontsLoaded && !fontError) {
    return null;
  }

  return (
    <SafeAreaProvider>
      <StatusBar style="light" />
      <AppFrame />
    </SafeAreaProvider>
  );
}

function AppFrame() {
  const pathname = usePathname();
  const { isDesktop } = useBreakpoint();
  const isLanding = pathname === '/';
  const showChrome = !isLanding;

  useEffect(() => {
    if (Platform.OS !== 'web') {
      return;
    }
    const active = screens.find((screen) => pathname.startsWith(`/${screen.name}`)) ?? screens[0];
    document.title = active.title;
  }, [pathname]);

  return (
    <View style={styles.root}>
      {showChrome && isDesktop ? <Sidebar /> : null}
      <View style={styles.main}>
        {showChrome && !isDesktop ? <MobileTopBar /> : null}
        <View style={styles.content}>
          <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: colors.bg } }}>
            {screens.map((screen) => (
              <Stack.Screen key={screen.name} name={screen.name} options={{ title: screen.title }} />
            ))}
          </Stack>
        </View>
        {showChrome && !isDesktop ? <BottomNavigation /> : null}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    flexDirection: 'row',
    backgroundColor: colors.bg,
  },
  main: {
    flex: 1,
    minWidth: 0,
    backgroundColor: colors.bg,
  },
  content: {
    flex: 1,
    minHeight: 0,
  },
});
