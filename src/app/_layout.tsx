import { ArchivoBlack_400Regular, useFonts } from '@expo-google-fonts/archivo-black';
import { Stack } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { useEffect } from 'react';
import { View } from 'react-native';
import { prefsStore } from '@/kit/prefs';
import { KitRoot } from '@/kit/Root';
import { useTheme } from '@/kit/theme';
import { brand } from '@/brand';
import { CoinStack } from '@/components/Coins';
import { FirstRun } from '@/kit/Intro';

SplashScreen.preventAutoHideAsync().catch(() => {});
const usePrefs = prefsStore('stackup', 8);

function Shell() {
  const { c } = useTheme();
  const onboarded = usePrefs((s) => s.onboarded);
  return (
    <View style={{ flex: 1, backgroundColor: c.bg }}>
      <FirstRun
        show={!onboarded}
        onDone={() => usePrefs.getState().setOnboarded()}
        start="/challenge/new"
        title="Stack it up"
        body="Pick a savings challenge and stack money in one tap. Small amounts, real progress."
        art={<CoinStack progress={0.6} size={160} />}
        points={[
          { emoji: '📅', text: "Add your payday and bills later to see what's safe to spend each day." },
          { emoji: '🔒', text: 'No bank login and no account. We never see your numbers.' },
        ]}
        cta="Pick a challenge"
      >
        <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: c.bg } }}>
          <Stack.Screen name="(tabs)" />
          <Stack.Screen name="challenge/[id]" options={{ headerShown: true, title: '', headerTintColor: c.text, headerStyle: { backgroundColor: c.bg }, headerShadowVisible: false }} />
          <Stack.Screen name="challenge/new" options={{ headerShown: true, title: 'New challenge', headerTintColor: c.text, headerStyle: { backgroundColor: c.bg }, headerShadowVisible: false }} />
          <Stack.Screen name="money" options={{ headerShown: true, title: 'Payday and bills', headerTintColor: c.text, headerStyle: { backgroundColor: c.bg }, headerShadowVisible: false }} />
        </Stack>
      </FirstRun>
    </View>
  );
}

export default function RootLayout() {
  const [loaded, error] = useFonts({ ArchivoBlack_400Regular });
  useEffect(() => {
    if (loaded || error) SplashScreen.hideAsync().catch(() => {});
  }, [loaded, error]);
  if (!loaded && !error) return null;
  return (
    <KitRoot brand={brand}>
      <Shell />
    </KitRoot>
  );
}
