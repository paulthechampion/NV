import { useEffect, useState } from 'react'
import Posts from '../services/posts'

const usePost = ({ postId }: { postId: number }) => {
  const [post, setPost] = useState<Omit<Post, 'videoSignedUrl'> | null>(null)
  const [loading, setLoading] = useState<boolean>(true)

  useEffect(() => {
    Posts.get(postId)
      .then((data) => {
        if (data) {
          const {
            total_comments,
            total_bids,
            total_likes,
            total_views,
            video_path,
            users,
            ...rest
          } = data

          if (!users) {
            throw new Error('User data is missing')
          }

          setPost({
            ...rest,
            users: users,
            likes: total_likes[0].count ?? 0,
            comments: total_comments[0].count ?? 0,
            bids: total_bids[0].count ?? 0,
            views: total_views[0].count ?? 0,
          })
        }
      })
      .finally(() => {
        setLoading(false)
      })
  }, [])

  return {
    post,
    loading,
  }
}

export default usePost
