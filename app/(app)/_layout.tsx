import React, { useEffect } from "react";
import { Redirect } from "expo-router";

import { useAuthStore } from "@/etc/store/authStore";

export default function AuthLayout() {
  const { session } = useAuthStore();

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
  return <Redirect href="/(tabs)/home" />;
}
