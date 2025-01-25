import { create } from "zustand";
import { supabase } from "../services/supabase";
import { Tables } from "../types/database.types";
import { mapUser } from "../utils/mapUsers";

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
    set({ isLoading: true });

    try {
      const {
        data: { user, session },
        error,
      } = await supabase.auth.signUp({
        email: input.email,
        password: input.password,
      });

      if (error) throw error;

      if (!user) throw new Error("Sign up failed. Please contact developer.");

      const { data: updatedUser, error: updateError } = await supabase
        .from("users")
        .insert({
          user_id: session?.user.id,
          email: input.email,
          name: input.fullName,
          contact_number: "",
          tags: [],
        });

      if (updateError) throw updateError;
    } catch (error) {
      console.error(error);
    } finally {
      set({ isLoading: false });
    }
  },
}));
