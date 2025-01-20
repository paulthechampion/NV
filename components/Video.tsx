import { useVideoPlayer, VideoSource, VideoView } from "expo-video";
import React, { forwardRef, useEffect, useImperativeHandle } from "react";
import { Pressable, Text, useWindowDimensions, View } from "react-native";
import { VStack } from "./ui/vstack";
import CommentsIcon from "./ui/custom/icons/CommnetsIcon";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { CUSTOM_TAB_HEIGHT } from "./CustomTab";
import HeartIcon from "./ui/custom/icons/HeartIcon";

export interface VideoHandler {
  pause: () => void;
  play: () => void;
}

interface VideoProps {
  videoSource: VideoSource;
}

export const Video = forwardRef<VideoHandler, VideoProps>(
  ({ videoSource }, ref) => {
    const { width, height } = useWindowDimensions();
    const insets = useSafeAreaInsets();

    const player = useVideoPlayer(videoSource, (player) => {
      player.loop = true;
    });

    useImperativeHandle(ref, () => ({
      pause: () => player.pause(),
      play: () => player.play(),
    }));

    const renderTotalComments = () => {
      return <Text className="text-white text-md font-roboto mt-2">1.4k</Text>;
    };

    const renderTotalFavorites = () => {
      return <Text className="text-white text-md font-roboto mt-2">1.4k</Text>;
    };

    return (
      <View style={{ width, height }}>
        <VideoView
          style={{ width, height, backgroundColor: "green" }}
          player={player}
          nativeControls={false}
          contentFit="cover"
        />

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

          <Pressable>
            <View className="border-2 bg-black border-[#000301] rounded-full p-2 items-center justify-center">
              <Text className="font-kenia text-white text-3xl">NV</Text>
            </View>
          </Pressable>
        </VStack>
      </View>
    );
  }
);
