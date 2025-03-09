import "@/global.css";
import React, { useEffect, useState } from "react";
import { seedServices } from "@/etc/services/supabase";
import { useFonts } from "expo-font";
import {
  useFonts as useGoogleFonts,
  Montserrat_100Thin,
  Montserrat_200ExtraLight,
  Montserrat_300Light,
  Montserrat_400Regular,
  Montserrat_500Medium,
  Montserrat_600SemiBold,
  Montserrat_700Bold,
  Montserrat_800ExtraBold,
  Montserrat_900Black,
  Montserrat_100Thin_Italic,
  Montserrat_200ExtraLight_Italic,
  Montserrat_300Light_Italic,
  Montserrat_400Regular_Italic,
  Montserrat_500Medium_Italic,
  Montserrat_600SemiBold_Italic,
  Montserrat_700Bold_Italic,
  Montserrat_800ExtraBold_Italic,
  Montserrat_900Black_Italic,
} from "@expo-google-fonts/montserrat";
import { SplashScreen, Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";

import { GluestackUIProvider } from "@/components/ui/gluestack-ui-provider";
import { AuthProvider } from "@/etc/store/authStore";

SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const [colorMode, setColorMode] = useState<"light" | "dark">("light");

  const [loaded, error] = useFonts({
    "Kenia-Regular": require("@/assets/fonts/Kenia-Regular.ttf"),
  });

  /**
   * Load Montserrat font from Google Fonts
   */
  const [googleFontsLoaded, googleFontsError] = useGoogleFonts({
    Montserrat_100Thin,
    Montserrat_200ExtraLight,
    Montserrat_300Light,
    Montserrat_400Regular,
    Montserrat_500Medium,
    Montserrat_600SemiBold,
    Montserrat_700Bold,
    Montserrat_800ExtraBold,
    Montserrat_900Black,
    Montserrat_100Thin_Italic,
    Montserrat_200ExtraLight_Italic,
    Montserrat_300Light_Italic,
    Montserrat_400Regular_Italic,
    Montserrat_500Medium_Italic,
    Montserrat_600SemiBold_Italic,
    Montserrat_700Bold_Italic,
    Montserrat_800ExtraBold_Italic,
    Montserrat_900Black_Italic,
  });

  useEffect(() => {
    const initApp = async () => {
      if (loaded || error || googleFontsLoaded || googleFontsError) {
        if (error) {
          console.log("Error loading fonts:", error);
        }

        if (googleFontsError) {
          console.log("Error loading Google Fonts:", googleFontsError);
        }

        await SplashScreen.hideAsync();
      }
    };

    initApp();
  }, [loaded, error, googleFontsError, googleFontsLoaded]);

  if (!loaded && !error) {
    return null;
  }

  return (
    <GluestackUIProvider mode={colorMode}>
      <AuthProvider>
        <Stack screenOptions={{ headerShown: false }} />
        <StatusBar style="light" />
      </AuthProvider>
    </GluestackUIProvider>
  );
}
