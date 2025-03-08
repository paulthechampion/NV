import { AppState } from "react-native";
import "react-native-url-polyfill/auto";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { createClient } from "@supabase/supabase-js";
import { Database } from "../types/database.types";

type Tables = Database["public"]["Tables"];

export type PostWithRelations = Tables["posts"]["Row"] & {
  likes: Tables["likes"]["Row"][];
  comments: Tables["comments"]["Row"][];
  views: Tables["views"]["Row"][];
  bids: Tables["bids"]["Row"][];
  user: Tables["users"]["Row"];
};

export const postServices = {
  getPostsForHome: async (): Promise<PostWithRelations[]> => {
    const { data: posts, error: postsError } = await supabase
      .from("posts")
      .select(
        `
        *,
        likes (*),
        comments (*),
        views (*),
        bids (*),
        user:users!posts_user_id_fkey(*)
      `
      )
      .order("created_at", { ascending: false });

    if (postsError) {
      throw new Error(`Error fetching posts: ${postsError.message}`);
    }

    return posts as unknown as PostWithRelations[];
  },

  getPostById: async (postId: number): Promise<PostWithRelations | null> => {
    const { data: post, error: postError } = await supabase
      .from("posts")
      .select(
        `
        *,
        likes (*),
        comments (*),
        views (*),
        bids (*),
        user:users!posts_user_id_fkey(*)
      `
      )
      .eq("id", postId)
      .single();

    if (postError) {
      throw new Error(`Error fetching post: ${postError.message}`);
    }

    return post as unknown as PostWithRelations;
  },
};

const supabaseUrl = process.env.EXPO_PUBLIC_SUPABASE_URL || "";
const supabaseAnonKey = process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY || "";

export const supabase = createClient<Database>(supabaseUrl, supabaseAnonKey, {
  auth: {
    storage: AsyncStorage,
    autoRefreshToken: true,
    persistSession: true,
    detectSessionInUrl: false,
  },
});

// Tells Supabase Auth to continuously refresh the session automatically
// if the app is in the foreground. When this is added, you will continue
// to receive `onAuthStateChange` events with the `TOKEN_REFRESHED` or
// `SIGNED_OUT` event if the user's session is terminated. This should
// only be registered once.
AppState.addEventListener("change", (state) => {
  if (state === "active") {
    supabase.auth.startAutoRefresh();
  } else {
    supabase.auth.stopAutoRefresh();
  }
});
