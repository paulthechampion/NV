import React from "react";
import { Redirect, Stack } from "expo-router";
import { useAuth } from "@/etc/contexts/AuthContext";
import { ImageBackground, SafeAreaView, StyleSheet, Text } from "react-native";

export default function AuthLayout() {
  const { isLoading, session } = useAuth();

  /**
   * While waiting for the session to be loaded,
   * only show a loading screen.
   */
  if (isLoading) {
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
  return <Stack />;
}
