export interface Bid {
  id: number; // Primary key
  post_id: number; // Foreign key referencing public.posts
  user_id: string; // UUID referencing auth.users
  amount: number; // Bid amount
  created_at: string; // Timestamp with time zone
  updated_at: string; // Timestamp with time zone
}
