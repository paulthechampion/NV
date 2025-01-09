import React, { useCallback, useRef } from "react";
import { Dimensions, FlatList, useWindowDimensions, View } from "react-native";

import { CustomTab } from "@/components/CustomTab";
import { Video } from "@/components/Video";
import { VideoSource } from "expo-video";

const assetId1 = require("@/assets/videos/1.mp4");
const assetId2 = require("@/assets/videos/2.mp4");
const assetId3 = require("@/assets/videos/3.mp4");
const assetId4 = require("@/assets/videos/4.mp4");
const assetId5 = require("@/assets/videos/5.mp4");

export default function HomeTab() {
  const { height } = useWindowDimensions();
  const viewabilityConfig = useRef({ viewAreaCoveragePercentThreshold: 50 });

  const list: VideoSource[] = [
    {
      assetId: assetId1,
      metadata: {
        title: "Video 1",
        artist: "Artist 1",
      },
    },
    {
      assetId: assetId2,
      metadata: {
        title: "Video 2",
        artist: "Artist 2",
      },
    },
    {
      assetId: assetId3,
      metadata: {
        title: "Video 3",
        artist: "Artist 3",
      },
    },
    {
      assetId: assetId4,
      metadata: {
        title: "Video 4",
        artist: "Artist 4",
      },
    },
    {
      assetId: assetId5,
      metadata: {
        title: "Video 5",
        artist: "Artist 5",
      },
    },
  ];

  const renderItem = useCallback(({ item }: { item: VideoSource }) => {
    return <Video videoSource={item} />;
  }, []);

  return (
    <View className="flex-1 w-full h-full bg-black">
      <FlatList
        disableIntervalMomentum
        data={list}
        keyExtractor={(_item, index) => String(index)}
        renderItem={renderItem}
        decelerationRate={"fast"}
        getItemLayout={(_item, index) => {
          return { length: height, offset: height * index, index };
        }}
        initialNumToRender={2}
        maxToRenderPerBatch={2}
        showsVerticalScrollIndicator={true}
        snapToAlignment={"center"}
        snapToInterval={height}
        updateCellsBatchingPeriod={50}
        viewabilityConfig={viewabilityConfig.current}
        windowSize={2}
        // onViewableItemsChanged={onViewCallBack}
      />
      <CustomTab />
    </View>
  );
}
