export {}

import type { VideoSource } from 'expo-video'
import { Database } from './database.types'

type Tables = Database['public']['Tables']
declare global {
  type StringOrNull = string | null
  type NumberOrNull = number | null
  type BooleanOrNull = boolean | null

  type User = Tables['users']['Row']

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

  type Bid = Tables['bids']['Row']

  interface BidItem extends Omit<Bid, 'user_id'> {
    user: {
      id: number
      displayName: string
      avatar_url: string
    }
  }
}
