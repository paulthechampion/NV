export interface Post {
  id: number; // Primary key
  user_id: string; // UUID referencing auth.users
  title: string; // Title of the post
  content: string; // Content of the post
}
