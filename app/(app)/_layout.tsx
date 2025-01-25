import React, { useEffect } from "react";
import { ImageBackground, SafeAreaView, StyleSheet, Text } from "react-native";
import { Redirect, Slot, Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";

import { useAuthStore } from "@/etc/store/authStore";
import { supabase } from "@/etc/services/supabase";

export default function AuthLayout() {
  const { hasHydrated, session, setSession, clearSession } = useAuthStore();

  useEffect(() => {
    /**
     * Get the existing session from supabase
     */
    supabase.auth.getSession().then(({ data: { session } }) => {
      if (!session) return;

      /**
       * Set the session if it's not null
       */
      setSession(session);
    });

    /**
     * Here we listen for auth state changes from supabase.
     * This is where the auth flow magic happens!
     */
    const { data } = supabase.auth.onAuthStateChange((event, session) => {
      if (event === "SIGNED_IN") {
        if (!session) return;
        setSession(session);
      }
      if (event === "SIGNED_OUT") {
        /**
         * Here you can add other cleanup logic or calls to functions / APIs
         * before clearing the session. For example, alerting the user that
         * they have been signed out.
         */
        clearSession();
      }
    });

    return () => {
      /**
       * Got to clean up after ourselves! For real!
       */
      data.subscription.unsubscribe();
    };
  }, []);

  /**
   * While waiting for the store to hydrate show
   * the loading screen.
   */
  if (!hasHydrated) {
    return (
      <SafeAreaView className="flex-1 bg-black items-center justify-center">
        <ImageBackground
          style={StyleSheet.absoluteFillObject}
          source={require("@/assets/images/splash.png")}
        />
        <Text className="text-gold font-kenia font-[100]">NV</Text>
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
