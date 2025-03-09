import { useVideoPlayer, VideoView } from 'expo-video'
import React, { forwardRef, useImperativeHandle } from 'react'
import { Pressable, Text, useWindowDimensions, View } from 'react-native'
import { VStack } from './ui/vstack'
import { useSafeAreaInsets } from 'react-native-safe-area-context'

import { Image } from './ui/image'
import { HStack } from './ui/hstack'
import { useRouter } from 'expo-router'
import { Box } from './ui/box'
import { Ionicons } from '@expo/vector-icons'

const CUSTOM_TAB_HEIGHT = 80

export interface VideoHandler {
  pause: () => void
  play: () => void
}

interface VideoProps {
  comments?: number
  favorites?: number
  item: PostItem
}

export const Video = forwardRef<VideoHandler, VideoProps>(
  ({ comments = 0, favorites = 0, item }, ref) => {
    const { postType, videoSource } = item
    const insets = useSafeAreaInsets()
    const router = useRouter()
    const { width, height: windowHeight } = useWindowDimensions()
    const height = windowHeight - insets.top

    console.log('videoSource', videoSource)

    const player = useVideoPlayer(videoSource, (player) => {
      player.loop = true
    })

    useImperativeHandle(ref, () => ({
      pause: () => player.pause(),
      play: () => player.play(),
    }))

    /**
     * Toggle video playing / pause
     */
    const handleOnPressVideo = () => {
      if (player.playing) {
        player.pause()
      } else {
        player.play()
      }
    }

    const renderTotalComments = () => {
      return (
        <Text className="text-white text-md font-roboto mt-2">{comments}</Text>
      )
    }

    const renderTotalFavorites = () => {
      return (
        <Text className="text-white text-md font-roboto mt-2">{favorites}</Text>
      )
    }

    const renderUserActions = () => {
      return (
        <VStack
          className="absolute right-8 shadow-soft-4"
          style={{
            bottom: insets.bottom + 25 + CUSTOM_TAB_HEIGHT,
          }}
          space="4xl"
        >
          <Pressable>
            <View className="items-center justify-center">
              {/* <CommentsIcon width={48} height={65} /> */}
              <Ionicons name="chatbubble" size={60} color="white" />
              {renderTotalComments()}
            </View>
          </Pressable>

          <Pressable>
            <View className="items-center justify-center">
              <Ionicons name="heart" size={60} color="white" />
              {renderTotalFavorites()}
            </View>
          </Pressable>

          <Pressable
            onPress={() => {
              player.pause()
              if (postType === 'auction') {
                router.navigate('/bid')
              } else {
                router.navigate('/purchase')
              }
            }}
          >
            <Box className="border-2 bg-[#00000080] border-[#000301] w-[60] h-[60] rounded-full p-4 items-center justify-center">
              <Text className="font-kenia text-white text-3xl">NV</Text>
            </Box>
          </Pressable>
        </VStack>
      )
    }

    const renderVideoMeta = () => {
      return (
        <HStack
          className="absolute left-6 items-center justify-center"
          style={{ bottom: insets.bottom + 25 + CUSTOM_TAB_HEIGHT }}
          space="lg"
        >
          <View className="rounded-full w-[48] h-[48]">
            <Image
              alt="Profile Picture"
              source={{ uri: 'https://picsum.photos/48' }}
              className="w-[48] h-[48] rounded-full"
            />
          </View>
          <Text className="text-white font-bold text-2xl">
            {item.user.displayName}
          </Text>
        </HStack>
      )
    }

    return (
      <View style={{ width, height }}>
        <Pressable onPress={handleOnPressVideo}>
          <VideoView
            style={{ width, height }}
            player={player}
            nativeControls={false}
            contentFit="cover"
          />
        </Pressable>

        {renderUserActions()}

        {renderVideoMeta()}
      </View>
    )
  },
)
