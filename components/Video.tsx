import { useVideoPlayer, VideoSource, VideoView } from "expo-video";
import React from "react";
import { useWindowDimensions, View } from "react-native";

interface VideoProps {
  videoSource: VideoSource;
}

export const Video: React.FC<VideoProps> = ({ videoSource }) => {
  const { width, height } = useWindowDimensions();

  const player = useVideoPlayer(videoSource, (player) => {
    player.loop = true;
    player.play();
  });

  return (
    <View style={{ width, height }}>
      <VideoView
        style={{ width, height, backgroundColor: "green" }}
        player={player}
        nativeControls={false}
        contentFit="cover"
      />
    </View>
  );
};
