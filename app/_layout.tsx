import "@/global.css";
import React from "react";
import { useFonts } from "expo-font";
import { Slot, SplashScreen } from "expo-router";
import { StatusBar } from "expo-status-bar";

import { AuthProvider } from "@/etc/contexts/AuthContext";
import { GluestackUIProvider } from "@/components/ui/gluestack-ui-provider";

SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const [loaded, error] = useFonts({
    "Kenia-Regular": require("@/assets/fonts/Kenia-Regular.ttf"),
  });

  React.useEffect(() => {
    if (loaded || error) {
      if (error) {
        console.log("Error loading fonts:", error);
      }
      SplashScreen.hideAsync();
    }
  }, [loaded, error]);

  if (!loaded && !error) {
    return null;
  }

  return (
    <GluestackUIProvider mode="system">
      <AuthProvider>
        <Slot />
      </AuthProvider>
      <StatusBar style="light" />
    </GluestackUIProvider>
  );
}
