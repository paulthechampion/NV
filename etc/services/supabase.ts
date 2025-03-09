import { AppState } from "react-native";
import "react-native-url-polyfill/auto";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { createClient } from "@supabase/supabase-js";
import { Database } from "../types/database.types";
import * as FileSystem from "expo-file-system";

type Tables = Database["public"]["Tables"];

export type PostWithRelations = Tables["posts"]["Row"] & {
  likes: Tables["likes"]["Row"][];
  comments: Tables["comments"]["Row"][];
  views: Tables["views"]["Row"][];
  bids: Tables["bids"]["Row"][];
  user: Tables["users"]["Row"];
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

export const seedServices = {
  seedDatabase: async () => {
    try {
      // Upload videos to storage and create posts
      const videos = [1, 2, 3, 4, 5];
      for (const videoNum of videos) {
        console.log(`Processing video ${videoNum}...`);

        // Read video file
        const videoPath = `assets/videos/${videoNum}.mp4`;
        const { exists } = await FileSystem.getInfoAsync(videoPath);
        if (!exists) throw new Error(`Video file ${videoPath} not found`);

        // Upload to Supabase storage
        console.log(`Uploading video ${videoNum} to storage...`);
        const fileName = `video_${Date.now()}_${videoNum}.mp4`;
        const fileContent = await FileSystem.readAsStringAsync(videoPath);
        const { data: uploadData, error: uploadError } = await supabase.storage
          .from("videos")
          .upload(fileName, fileContent, {
            contentType: "video/mp4",
          });

        if (uploadError)
          throw new Error(
            `Error uploading video ${videoNum}: ${uploadError.message}`
          );

        // Get public URL
        const {
          data: { publicUrl },
        } = supabase.storage.from("videos").getPublicUrl(fileName);

        // Create post
        const { data: post, error: postError } = await supabase
          .from("posts")
          .insert({
            title: `Sample Video ${videoNum}`,
            description: `This is a sample video ${videoNum} description`,
            video_url: publicUrl,
            price: Math.floor(Math.random() * 1000) + 100,
            discount: Math.floor(Math.random() * 30),
            type: videoNum % 2 === 0 ? "auction" : "direct_sale",
            status: "active",
            tags: ["sample", `tag${videoNum}`],
            user_id: "7432eb55-59da-4fa2-b65f-8c25a1aaee04",
            auction_end_date: new Date(
              Date.now() + 7 * 24 * 60 * 60 * 1000
            ).toISOString(),
          })
          .select()
          .single();

        if (postError)
          throw new Error(
            `Error creating post ${videoNum}: ${postError.message}`
          );
        if (!post) throw new Error(`Post ${videoNum} not created`);

        // Create likes
        await supabase.from("likes").insert({
          post_id: post.id,
          total_likes: Math.floor(Math.random() * 100),
        });

        // Create views
        await supabase.from("views").insert({
          post_id: post.id,
          total_views: Math.floor(Math.random() * 1000),
        });

        // Create comments
        await supabase.from("comments").insert([
          {
            post_id: post.id,
            user_id: "7432eb55-59da-4fa2-b65f-8c25a1aaee04",
            content: `Great video ${videoNum}!`,
            level: 0,
          },
          {
            post_id: post.id,
            user_id: "7432eb55-59da-4fa2-b65f-8c25a1aaee04",
            content: `Love this ${videoNum}`,
            level: 0,
          },
        ]);

        // Create bids for auction posts
        if (post.type === "auction") {
          await supabase.from("bids").insert([
            {
              post_id: post.id,
              user_id: "7432eb55-59da-4fa2-b65f-8c25a1aaee04",
              price: post.price + 50,
            },
            {
              post_id: post.id,
              user_id: "7432eb55-59da-4fa2-b65f-8c25a1aaee04",
              price: post.price + 100,
            },
          ]);
        }
      }

      return { success: true, message: "Database seeded successfully" };
    } catch (error) {
      return {
        success: false,
        message:
          error instanceof Error ? error.message : "Failed to seed database",
      };
    }
  },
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
