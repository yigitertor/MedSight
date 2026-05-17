import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { Colors } from '../constants/Colors';
import { useAuthStore } from '../store/authStore';
import { setLanguage } from '../constants/i18n';

export default function RootLayout() {
  const language = useAuthStore((s) => s.language);
  setLanguage(language);

  return (
    <>
      <StatusBar style="light" backgroundColor={Colors.background} />
      <Stack
        screenOptions={{
          headerShown: false,
          contentStyle: { backgroundColor: Colors.background },
          animation: 'slide_from_right',
        }}
      >
        <Stack.Screen name="index" />
        <Stack.Screen name="(auth)/welcome" />
        <Stack.Screen name="(auth)/login" />
        <Stack.Screen name="(auth)/verify" />
        <Stack.Screen name="(tabs)" />
        <Stack.Screen
          name="hospital/[id]"
          options={{ animation: 'slide_from_bottom' }}
        />
      </Stack>
    </>
  );
}
