import { create } from "zustand";
import { User } from "../types/user";
import { supabase } from "../services/supabase";

type SignUpInput = {
  fullName: string;
  email: string;
  password: string;
  confirmPassword: string;
};

interface UserState {
  user: User | null;
  isLoading: boolean;
  createAccount: (input: SignUpInput) => Promise<void>;
}

export const userStore = create<UserState>()((set) => ({
  user: null,
  isLoading: false,
  createAccount: async (input) => {
    try {
      set({ isLoading: true });

      const { data, error } = await supabase.auth.signUp({
        email: input.email,
        password: input.password,
      });

      if (error) throw error;
      if (!data) throw new Error("Sign up failed. Please contact developer.");

      await supabase.from("users").upsert({
        user_id: data.user?.id,
        name: input.fullName,
      });

      set({
        user: {
          fullName: input.fullName,
          email: input.email,
        },
        isLoading: false,
      });
    } catch (error) {
      console.log(typeof error);
    } finally {
      set({ isLoading: false });
    }
  },
}));
