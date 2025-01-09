import { useVideoPlayer, VideoSource, VideoView } from "expo-video";
import React, { forwardRef, useEffect, useImperativeHandle } from "react";
import { useWindowDimensions, View } from "react-native";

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

    const player = useVideoPlayer(videoSource, (player) => {
      player.loop = true;
    });

    useImperativeHandle(ref, () => ({
      pause: () => player.pause(),
      play: () => player.play(),
    }));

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
  }
);
