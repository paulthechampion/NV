import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import AsyncStorage from "@react-native-async-storage/async-storage";
import React from "react";
import { StyleSheet, View, ViewProps } from "react-native";
import { Session } from "@supabase/supabase-js";
import { supabase } from "../services/supabase";

interface AuthState {
  isLoading: boolean;
  hasHydrated: boolean;
  hasCompletedSessionCheck: boolean;
  session: Session | null;
  setSession: (session: Session) => void;
  signIn: (user: { email: string; password: string }) => Promise<void>;
  signOut: () => Promise<void>;
  clearSession: () => void;
  onRehydrate: (hasHydrated: boolean) => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      isLoading: true,
      hasHydrated: false,
      hasCompletedSessionCheck: false,
      session: null,
      setSession: (session) => {
        set({ session });
      },
      clearSession: () => {
        set({ session: null });
      },
      signIn: async (user) => {
        set({ isLoading: true });

        try {
          const {
            data: { session },
            error,
          } = await supabase.auth.signInWithPassword({
            email: user.email,
            password: user.password,
          });

          if (error) {
            throw error.message;
          }

          set({ session });
        } catch (error) {
          throw error;
        } finally {
          set({ isLoading: false });
        }
      },
      signOut: async () => {
        /**
         * Here you can do other stuff before the user signs out.
         * Do some pre-signout cleanup if needed.
         */
        try {
          await supabase.auth.signOut();
          set({ session: null });
        } catch (error) {
          console.log("Error signing out", error);
        }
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
