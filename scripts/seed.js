#!/usr/bin/env node
import { createClient } from "@supabase/supabase-js";
import * as FileSystem from "expo-file-system";
import "react-native-url-polyfill/auto";
import AsyncStorage from "@react-native-async-storage/async-storage";

const FIXED_USER_ID = "7432eb55-59da-4fa2-b65f-8c25a1aaee04";

const supabaseUrl = process.env.EXPO_PUBLIC_SUPABASE_URL || "";
const supabaseAnonKey = process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY || "";

const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    storage: AsyncStorage,
    autoRefreshToken: true,
    persistSession: true,
    detectSessionInUrl: false,
  },
});

async function seedDatabase() {
  try {
    // Create the fixed user
    const { data: user, error: userError } = await supabase
      .from("users")
      .insert({
        name: "Fixed User",
        email: "fixed@example.com",
        tags: ["art", "music", "fashion"],
        contact_number: "+1234567890",
        user_id: FIXED_USER_ID,
      })
      .select()
      .single();

    if (userError) throw new Error(`Error creating user: ${userError.message}`);
    if (!user) throw new Error("No user created");

    // Upload videos and create posts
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
          user_id: FIXED_USER_ID,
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
          user_id: FIXED_USER_ID,
          content: `Great video ${videoNum}!`,
          level: 0,
        },
        {
          post_id: post.id,
          user_id: FIXED_USER_ID,
          content: `Love this ${videoNum}`,
          level: 0,
        },
      ]);

      // Create bids for auction posts
      if (post.type === "auction") {
        await supabase.from("bids").insert([
          {
            post_id: post.id,
            user_id: FIXED_USER_ID,
            price: post.price + 50,
          },
          {
            post_id: post.id,
            user_id: FIXED_USER_ID,
            price: post.price + 100,
          },
        ]);
      }
    }

    console.log("Database seeded successfully");
    return { success: true, message: "Database seeded successfully" };
  } catch (error) {
    console.error("Seeding error:", error);
    return {
      success: false,
      message:
        error instanceof Error ? error.message : "Failed to seed database",
    };
  }
}

// Run the seed
seedDatabase().catch(console.error);
