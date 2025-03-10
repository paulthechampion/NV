import { supabase } from './supabase'

const fetchAllPosts = async () => {
  const { data, error } = await supabase
    .from('posts')
    .select(
      `
      *,
      users (*),
      total_views:views!post_id(count),
      total_likes:likes!post_id(count),
      total_bids:bids!post_id(count),
      total_comments:comments!post_id(count)
      `,
    )
    .range(0, 10)

  if (error) {
    return []
  }

  const formattedData = data?.map(async (post): Promise<Post> => {
    const {
      total_comments,
      total_views,
      total_bids,
      total_likes,
      video_path,
      ...rest
    } = post

    if (!post.users) {
      throw new Error('User data is missing')
    }

    console.log('videoPath', video_path)
    const { data: video, error: signingError } = await supabase.storage
      .from('posts') // Replace with your bucket name
      .createSignedUrl(video_path, 60 * 24 * 24) // 24 hours validity

    if (signingError) {
      console.error('Error listing files:', signingError)
    } else {
      console.log('Files:', video)
    }

    return Promise.resolve({
      ...rest,
      comments: total_comments[0].count ?? 0,
      views: total_views[0].count ?? 0,
      bids: total_bids[0].count ?? 0,
      likes: total_likes[0].count ?? 0,
      users: post.users,
      videoSignedUrl: video?.signedUrl ?? '',
    })
  })

  return Promise.all(formattedData)
}

const fetchPost = async (postId: number) => {
  let { data, error } = await supabase
    .from('posts')
    .select(
      `
      *,
      users (*),
      total_views:views!post_id(count),
      total_likes:likes!post_id(count),
      total_bids:bids!post_id(count),
      total_comments:comments!post_id(count)
      `,
    )
    .eq('id', postId)
    .single()

  if (error) {
    return null
  }

  return data
}

const Posts = {
  getAll: fetchAllPosts,
  get: fetchPost,
}

export default Posts
