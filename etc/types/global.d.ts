export {};

import type { VideoSource } from "expo-video";
import { Database } from "./database.types";

type Tables = Database["public"]["Tables"];
declare global {
  type StringOrNull = string | null;
  type NumberOrNull = number | null;
  type BooleanOrNull = boolean | null;

  interface User {
    id: number;
    userId: string | null;
    email: string;
    contactNumber: string | null;
    name: string;
    tags: string[];
    createdAt: string | null;
    updatedAt: string | null;
    lastLoginAt: string | null;
  }

  type PostType = "auction" | "direct_sale";

  type PostWithRelations = Tables["posts"]["Row"] & {
    user: Tables["users"]["Row"];
    likes: number;
    comments: number;
    views: number;
    bids: number;
  };

  interface Post extends PostWithRelations {}

  type NotificationType =
    | "follow"
    | "like"
    | "comment"
    | "mention"
    | "repost"
    | "won_bid";

  interface NVNotification {
    id: number;
    type: NotificationType;
    createdAt: Date;
    user: {
      id: number;
      displayName: string;
      image: string;
    };
    post?: {
      id: number;
      title: string;
      price: number;
      type: PostType;
    };
    bid?: {
      id: number;
      title: string;
    };
    comment?: {
      id: number;
      content: string;
    };
  }
}
