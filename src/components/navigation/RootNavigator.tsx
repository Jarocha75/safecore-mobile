import {
  Barlow_400Regular,
  Barlow_500Medium,
  Barlow_600SemiBold,
} from "@expo-google-fonts/barlow";
import {
  BarlowSemiCondensed_600SemiBold,
  BarlowSemiCondensed_700Bold,
} from "@expo-google-fonts/barlow-semi-condensed";
import { useFonts } from "expo-font";
import { Stack } from "expo-router";
import * as SplashScreen from "expo-splash-screen";
import { useEffect } from "react";
import { View } from "react-native";

import OfflineBanner from "@/components/ui/OfflineBanner";

import { Palette } from "@/constants/palette";
import { useSession } from "@/context/SessionContext";
import { usePushNotifications } from "@/hooks/usePushNotifications";

SplashScreen.preventAutoHideAsync();

export default function RootNavigator() {
  const { session, isLoading } = useSession();
  usePushNotifications();
  const [loaded, error] = useFonts({
    Barlow_400Regular,
    Barlow_500Medium,
    Barlow_600SemiBold,
    BarlowSemiCondensed_600SemiBold,
    BarlowSemiCondensed_700Bold,
  });

  const ready = (loaded || error) && !isLoading;

  useEffect(() => {
    if (ready) SplashScreen.hideAsync();
  }, [ready]);

  if (!ready) return null;

  return (
    <View style={{ flex: 1, backgroundColor: Palette.background }}>
      <OfflineBanner />
      <Stack
        screenOptions={{
          headerShown: false,
          contentStyle: { backgroundColor: Palette.background },
        }}
      >
        {/* "/" musí existovať vždy – appka na nej štartuje aj s uloženým prihlásením. */}
        <Stack.Screen name="index" />

        <Stack.Protected guard={!session}>
          <Stack.Screen name="login" />
          <Stack.Screen name="forgot-password" />
        </Stack.Protected>

        <Stack.Protected guard={!!session}>
          <Stack.Screen name="(tabs)" />
          <Stack.Screen name="courses/index" />
          <Stack.Screen name="legislation/index" />
          <Stack.Screen name="legislation/[id]" />
          <Stack.Screen name="documents/index" />
          <Stack.Screen name="documents/[id]" />
          <Stack.Screen name="tips/index" />
          <Stack.Screen name="tips/[id]/index" />
          <Stack.Screen name="tips/[id]/[sectionId]" />
          <Stack.Screen name="courses/[id]" />
          <Stack.Screen name="course-tests/[courseId]" />
          <Stack.Screen name="quiz/[testId]" />
          <Stack.Screen name="practice-exam/[courseId]" />
          <Stack.Screen name="exam-answers/[courseId]/[part]" />
          <Stack.Screen name="notifications" />
          <Stack.Screen name="terms" />
          <Stack.Screen name="firearm-license" />
          <Stack.Screen name="sbs-license" />
        </Stack.Protected>
      </Stack>
    </View>
  );
}
