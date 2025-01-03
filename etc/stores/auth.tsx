import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import AsyncStorage from "@react-native-async-storage/async-storage";
import React from "react";
import { StyleSheet, View, ViewProps } from "react-native";

interface AuthStates {
  isLoading: boolean;
  hasHydrated: boolean;
  hasCompletedSessionCheck: boolean;
  session: StringOrNull;
}

interface AuthActions {
  signIn: (user: { email: string; password: string }, cb: () => void) => void;
  signOut: () => void;
  checkSession: () => void;
  clearSession: () => void;
  onRehydrate: (hasHydrated: boolean) => void;
}

type AuthStore = AuthStates & AuthActions;

export const useAuthStore = create<AuthStore>()(
  persist(
    (set) => ({
      isLoading: true,
      hasHydrated: false,
      hasCompletedSessionCheck: false,
      session: null,
      checkSession: () => {
        console.log("Chgecking session...");
        set({ hasCompletedSessionCheck: false });
        /**
         * Tepmorarily set a timeout to simulate a session check
         */
        setTimeout(() => {
          set({ hasCompletedSessionCheck: true });
          console.log("Session check completed");
        }, 3000);
      },
      clearSession: () => {
        set({ session: null });
      },
      signIn: (user, cb) => {
        set({ session: user.email });
        cb();
      },
      signOut: () => {
        set({ session: null });
      },
      onRehydrate: (hasHydrated) => {
        set({ hasHydrated });
      },
    }),
    {
      name: "auth-store",
      storage: createJSONStorage(() => AsyncStorage),
      onRehydrateStorage: () => (state, _error) => {
        state?.onRehydrate(true);
      },
    }
  )
);

export const AuthProvider = (props: {
  children: React.ReactNode;
  style?: ViewProps["style"];
}) => {
  const { checkSession } = useAuthStore();

  React.useEffect(() => {
    checkSession();
  }, []);

  return (
    <View
      style={[
        { flex: 1, width: "100%", height: "100%" },
        // Apply custom style if provided
        props.style,
      ]}
    >
      {props.children}
    </View>
  );
};
