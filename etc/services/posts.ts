import { supabase } from "./supabase";

const fetchAllPosts = async () => {
  const { data, error } = await supabase.from("posts").select(`
    *,
    users (*),
    total_views:views!post_id(count),
    total_likes:likes!post_id(count),
    total_bids:bids!post_id(count),
    total_comments:comments!post_id(count)
  `);

  if (error) {
    console.log("error", error);
    return [];
  }

  const formattedData = data?.map((post) => {
    const { total_comments, total_views, total_bids, total_likes, ...rest } =
      post;
    return {
      ...rest,
      comments: total_comments.length ?? 0,
      views: total_views[0].count ?? 0,
      bids: total_bids[0].count ?? 0,
      likes: total_likes[0].count ?? 0,
    };
  });

  console.log("formattedData", formattedData);

  return formattedData;
};

const Posts = {
  getAll: fetchAllPosts,
};

export default Posts;
