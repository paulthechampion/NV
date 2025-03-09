import React, { useCallback, useEffect, useRef, useState } from 'react'
import {
  FlatList,
  ListRenderItemInfo,
  RefreshControl,
  useWindowDimensions,
  ViewToken,
  ActivityIndicator,
  Text,
} from 'react-native'

import { Video, VideoHandler } from '@/components/Video'
import { VideoSource } from 'expo-video'
import { useNavigation } from 'expo-router'
import { Container, Header } from '@/components/ui/custom'
import { useSafeAreaInsets } from 'react-native-safe-area-context'

import Posts from '@/etc/services/posts'

export default function HomeTab() {
  const insets = useSafeAreaInsets()
  const isScreenActive = useRef(true)
  const navigation = useNavigation()

  const { height: windowHeight } = useWindowDimensions()
  const height = windowHeight - insets.top
  const viewabilityConfig = useRef({ viewAreaCoveragePercentThreshold: 50 })

  const videosRef = useRef<FlatList<Post>>(null)
  const videoRefs = useRef<VideoHandler[]>([])
  const activeIndex = useRef(0)

  const [posts, setPosts] = useState<Post[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const fetchPosts = async () => {
    try {
      setIsLoading(true)
      setError(null)
      const allPosts = await Posts.getAll()
      setPosts(allPosts)
    } catch (err) {
      console.log('err', err)
      setError(err instanceof Error ? err.message : 'Failed to fetch posts')
    } finally {
      setIsLoading(false)
    }
  }

  useEffect(() => {
    fetchPosts()
  }, [])

  const renderItem = useCallback(
    ({ item, index }: ListRenderItemInfo<Post>) => {
      // Transform PostWithRelations to Post
      const post: PostItem = {
        id: item.id,
        postType: item.type === 'auction' ? 'auction' : 'direct_sale',
        videoSource: {
          uri: item.videoSignedUrl,
          metadata: {
            title: item.title,
            artist: item.users.name,
          },
        },
        user: {
          id: item.users.id,
          displayName: item.users.name,
          avatar: '',
        },
        likes: item.likes,
        comments: item.comments,
        bids: item.bids,
        views: item.views,
      }

      return (
        <Video
          ref={(ref) => {
            if (ref) {
              videoRefs.current[index] = ref
            }
          }}
          item={post}
          comments={item.comments}
          favorites={item.likes}
        />
      )
    },
    [],
  )

  const playCurrentVideo = () => {
    videoRefs.current[activeIndex.current]?.play()
  }

  const pauseCurrentVideo = () => {
    videoRefs.current[activeIndex.current]?.pause()
  }

  const onViewCallBack = React.useCallback(
    (info: { viewableItems: Array<ViewToken>; changed: Array<ViewToken> }) => {
      info.changed.forEach((item) => {
        if (item.index !== null) {
          if (item.isViewable) {
            videoRefs.current[item.index]?.play()
            activeIndex.current = item.index
          } else {
            videoRefs.current[item.index]?.pause()
          }
        }
      })

      // if (activeIndex.current === dataLength.current - 3) {
      //   setCanFetchMore(true);
      // }
    },
    [],
  )

  useEffect(() => {
    const unsubscribeFocus = navigation.addListener('focus', () => {
      isScreenActive.current = true
      playCurrentVideo()
    })
    const unsubscribeBlur = navigation.addListener('blur', () => {
      isScreenActive.current = false
      pauseCurrentVideo()
    })

    return () => {
      unsubscribeFocus()
      unsubscribeBlur()
    }
  }, [navigation])

  return (
    <Container>
      <Header />
      {isLoading ? (
        <ActivityIndicator size="large" color="#fff" style={{ flex: 1 }} />
      ) : error ? (
        <Text style={{ color: '#fff', textAlign: 'center', marginTop: 20 }}>
          {error}
        </Text>
      ) : (
        <FlatList
          ref={videosRef}
          disableIntervalMomentum
          data={posts}
          keyExtractor={(_item, index) => String(index)}
          renderItem={renderItem}
          decelerationRate={'fast'}
          getItemLayout={(_item, index) => {
            return { length: height, offset: height * index, index }
          }}
          initialNumToRender={2}
          maxToRenderPerBatch={2}
          snapToAlignment={'center'}
          snapToInterval={height}
          updateCellsBatchingPeriod={50}
          viewabilityConfig={viewabilityConfig.current}
          windowSize={2}
          onViewableItemsChanged={onViewCallBack}
          showsVerticalScrollIndicator={false}
          style={{ backgroundColor: '#000' }}
          refreshControl={
            <RefreshControl refreshing={isLoading} onRefresh={fetchPosts} />
          }
        />
      )}
    </Container>
  )
}
