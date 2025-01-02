import React, { useEffect } from "react";
import { ImageBackground, SafeAreaView, StyleSheet, Text } from "react-native";
import { Redirect, Slot, Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";

import { useAuthStore } from "@/etc/stores/auth";

export default function AuthLayout() {
  const { hasHydrated, hasCompletedSessionCheck, checkSession, session } =
    useAuthStore();

  useEffect(() => {
    /**
     * Check for session when storage has hydrated
     */
    if (hasHydrated) {
      checkSession();
    }
  }, [hasHydrated]);

  useEffect(() => {
    console.log("session", session);
  }, [session]);

  /**
   * While waiting for the store to hydrate show
   * the loading screen.
   */
  if (!hasHydrated || !hasCompletedSessionCheck) {
    return (
      <SafeAreaView className="flex-1 bg-black items-center justify-center">
        <ImageBackground
          style={StyleSheet.absoluteFillObject}
          source={require("@/assets/images/splash.png")}
        />
        <Text
          className="text-white"
          style={{
            fontFamily: "Kenia-Regular",
            fontSize: 100,
            color: "#E0C369",
          }}
        >
          NV
        </Text>
        <StatusBar style="light" />
      </SafeAreaView>
    );
  }

  /**
   * If the session is not loaded or available,
   * redirect to the sign-in page.
   */
  if (!session) {
    /**
     * Use /signin or /(auth)/signin.
     * (group) can be omitted as per docs
     * */
    return <Redirect href="/(auth)/signin" />;
  }

  /**
   * If the session is loaded and available,
   * mount the main application stack.
   */
  return <Slot />;
}
