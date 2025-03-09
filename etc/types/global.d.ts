export {}

import type { VideoSource } from 'expo-video'
import { Database } from './database.types'

type Tables = Database['public']['Tables']
declare global {
  type StringOrNull = string | null
  type NumberOrNull = number | null
  type BooleanOrNull = boolean | null

  interface User {
    contact_number: string | null
    created_at: string | null
    email: string
    id: number
    last_logged_in: string | null
    name: string
    role: string | null
    tags: string[] | null
    updated_at: string | null
    user_id: string | nul
  }

  type PostType = 'auction' | 'direct_sale'

  type PostWithRelations = Tables['posts']['Row'] & {
    users: Tables['users']['Row']
    likes: number
    comments: number
    views: number
    bids: number
  }

  interface Post extends Omit<PostWithRelations, 'video_path'> {
    videoSignedUrl: string
  }

  type PostItem = {
    id: number
    postType: PostType
    videoSource: {
      uri: string
      metadata: {
        title: string
        artist: string
      }
    }
    user: {
      id: number
      displayName: string
      avatar: string
    }
    comments: number
    likes: number
    views: number
    bids: number
  }

  type NotificationType =
    | 'follow'
    | 'like'
    | 'comment'
    | 'mention'
    | 'repost'
    | 'won_bid'

  interface NVNotification {
    id: number
    type: NotificationType
    createdAt: Date
    user: {
      id: number
      displayName: string
      image: string
    }
    post?: {
      id: number
      title: string
      price: number
      type: PostType
    }
    bid?: {
      id: number
      title: string
    }
    comment?: {
      id: number
      content: string
    }
  }
}
