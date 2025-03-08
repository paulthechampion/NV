import React, { useCallback, useEffect, useMemo, useRef } from "react";
import {
  FlatList,
  ListRenderItemInfo,
  RefreshControl,
  useWindowDimensions,
  ViewToken,
} from "react-native";

import { Video, VideoHandler } from "@/components/Video";
import { VideoSource } from "expo-video";
import { useNavigation } from "expo-router";
import { Container, Header } from "@/components/ui/custom";
import { useSafeAreaInsets } from "react-native-safe-area-context";

const assetId1 = require("@/assets/videos/1.mp4");
const assetId2 = require("@/assets/videos/2.mp4");
const assetId3 = require("@/assets/videos/3.mp4");
const assetId4 = require("@/assets/videos/4.mp4");
const assetId5 = require("@/assets/videos/5.mp4");

export default function HomeTab() {
  const insets = useSafeAreaInsets();
  const isScreenActive = useRef(true);
  const navigation = useNavigation();

  const { height: windowHeight } = useWindowDimensions();
  const height = windowHeight - insets.top;
  const viewabilityConfig = useRef({ viewAreaCoveragePercentThreshold: 50 });

  const videosRef = useRef<FlatList<VideoSource>>(null);
  const videoRefs = useRef<VideoHandler[]>([]);
  const activeIndex = useRef(0);

  const posts: Post[] = [
    {
      id: 1,
      title: "Video 1",
      postType: "auction",
      videoSource: {
        assetId: assetId1,
        metadata: {
          title: "Video 1",
          artist: "Artist 1",
        },
      },
    },
    // {
    //   id: 2,
    //   title: "Video 2",
    //   postType: "direct_sale",
    //   videoSource: {
    //     assetId: assetId2,
    //     metadata: {
    //       title: "Video 2",
    //       artist: "Artist 2",
    //     },
    //   },
    // },
    // {
    //   id: 3,
    //   title: "Video 3",
    //   postType: "auction",
    //   videoSource: {
    //     assetId: assetId3,
    //     metadata: {
    //       title: "Video 3",
    //       artist: "Artist 3",
    //     },
    //   },
    // },
    // {
    //   id: 4,
    //   title: "Video 4",
    //   postType: "direct_sale",
    //   videoSource: {
    //     assetId: assetId4,
    //     metadata: {
    //       title: "Video 4",
    //       artist: "Artist 4",
    //     },
    //   },
    // },
    // {
    //   id: 5,
    //   title: "Video 5",
    //   postType: "auction",
    //   videoSource: {
    //     assetId: assetId5,
    //     metadata: {
    //       title: "Video 5",
    //       artist: "Artist 5",
    //     },
    //   },
    // },
  ];

  const renderItem = useCallback((itemProps: ListRenderItemInfo<Post>) => {
    return (
      <Video
        ref={(ref) => {
          if (ref) {
            videoRefs.current[itemProps.index] = ref;
          }
        }}
        item={itemProps.item}
      />
    );
  }, []);

  const playCurrentVideo = () => {
    videoRefs.current[activeIndex.current]?.play();
  };

  const pauseCurrentVideo = () => {
    videoRefs.current[activeIndex.current]?.pause();
  };

  const onViewCallBack = React.useCallback(
    (info: { viewableItems: Array<ViewToken>; changed: Array<ViewToken> }) => {
      info.changed.forEach((item) => {
        if (item.index !== null) {
          if (item.isViewable) {
            videoRefs.current[item.index]?.play();
            activeIndex.current = item.index;
          } else {
            videoRefs.current[item.index]?.pause();
          }
        }
      });

      // if (activeIndex.current === dataLength.current - 3) {
      //   setCanFetchMore(true);
      // }
    },
    []
  );

  useEffect(() => {
    const unsubscribeFocus = navigation.addListener("focus", () => {
      isScreenActive.current = true;
      playCurrentVideo();
    });
    const unsubscribeBlur = navigation.addListener("blur", () => {
      isScreenActive.current = false;
      pauseCurrentVideo();
    });

    return () => {
      unsubscribeFocus();
      unsubscribeBlur();
    };
  }, [navigation]);

  return (
    <Container>
      <Header />
      <FlatList
        ref={videosRef}
        disableIntervalMomentum
        data={posts}
        keyExtractor={(_item, index) => String(index)}
        renderItem={renderItem}
        decelerationRate={"fast"}
        getItemLayout={(_item, index) => {
          return { length: height, offset: height * index, index };
        }}
        initialNumToRender={2}
        maxToRenderPerBatch={2}
        snapToAlignment={"center"}
        snapToInterval={height}
        updateCellsBatchingPeriod={50}
        viewabilityConfig={viewabilityConfig.current}
        windowSize={2}
        onViewableItemsChanged={onViewCallBack}
        showsVerticalScrollIndicator={false}
        style={{ backgroundColor: "#000" }}
      />
    </Container>
  );
}
