import { useVideoPlayer, VideoSource, VideoView } from "expo-video";
import React, { forwardRef, useEffect, useImperativeHandle } from "react";
import { Pressable, Text, useWindowDimensions, View } from "react-native";
import { VStack } from "./ui/vstack";
import CommentsIcon from "./ui/custom/icons/CommnetsIcon";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import HeartIcon from "./ui/custom/icons/HeartIcon";
import { Image } from "./ui/image";
import { HStack } from "./ui/hstack";
import Header from "./ui/custom/Header/Header";
import { useRouter } from "expo-router";

const CUSTOM_TAB_HEIGHT = 80;

export interface VideoHandler {
  pause: () => void;
  play: () => void;
}

interface VideoProps {
  comments?: number;
  favorites?: number;
  postType?: string;
  videoSource: VideoSource;
}

export const Video = forwardRef<VideoHandler, VideoProps>(
  ({ comments = 0, favorites = 0, postType, videoSource }, ref) => {
    const router = useRouter();
    const { width, height } = useWindowDimensions();
    const insets = useSafeAreaInsets();

    const player = useVideoPlayer(videoSource, (player) => {
      player.loop = true;
    });

    useImperativeHandle(ref, () => ({
      pause: () => player.pause(),
      play: () => player.play(),
    }));

    /**
     * Toggle video playing / pause
     */
    const handleOnPressVideo = () => {
      if (player.playing) {
        player.pause();
      } else {
        player.play();
      }
    };

    const renderTotalComments = () => {
      return (
        <Text className="text-white text-md font-roboto mt-2">{comments}</Text>
      );
    };

    const renderTotalFavorites = () => {
      return (
        <Text className="text-white text-md font-roboto mt-2">{favorites}</Text>
      );
    };

    const renderUserActions = () => {
      return (
        <VStack
          className="absolute right-8 bottom-0 h-[240]"
          style={{
            bottom: insets.bottom + CUSTOM_TAB_HEIGHT * 2,
          }}
          space="4xl"
        >
          <Pressable>
            <View className="items-center justify-center">
              <CommentsIcon width={48} height={65} />
              {renderTotalComments()}
            </View>
          </Pressable>

          <Pressable>
            <View className="items-center justify-center">
              <HeartIcon width={48} height={44} />
              {renderTotalFavorites()}
            </View>
          </Pressable>

          <Pressable
            onPress={() => {
              player.pause();
              if (postType === "bid") {
                router.navigate("/bid");
              } else {
                router.navigate("/purchase");
              }
            }}
          >
            <View className="border-2 bg-black border-[#000301] rounded-full p-2 items-center justify-center">
              <Text className="font-kenia text-white text-3xl">NV</Text>
            </View>
          </Pressable>
        </VStack>
      );
    };

    const renderVideoMeta = () => {
      return (
        <HStack
          className="absolute left-6 items-center justify-center"
          style={{ bottom: insets.bottom + 40 + CUSTOM_TAB_HEIGHT }}
          space="lg"
        >
          <View className="rounded-full w-[48] h-[48]">
            <Image
              alt="Profile Picture"
              source={{ uri: "https://picsum.photos/48" }}
              className="w-[48] h-[48] rounded-full"
            />
          </View>
          <Text className="text-white font-bold text-2xl">Festus SZN ICE</Text>
        </HStack>
      );
    };

    return (
      <View style={{ width, height }}>
        <Header />

        <Pressable onPress={handleOnPressVideo}>
          <VideoView
            style={{ width, height, backgroundColor: "green" }}
            player={player}
            nativeControls={false}
            contentFit="cover"
          />
        </Pressable>

        {renderUserActions()}

        {renderVideoMeta()}
      </View>
    );
  }
);
