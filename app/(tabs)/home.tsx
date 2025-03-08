import React, { useCallback, useEffect, useRef, useState } from "react";
import {
  FlatList,
  ListRenderItemInfo,
  RefreshControl,
  useWindowDimensions,
  ViewToken,
  ActivityIndicator,
  Text,
} from "react-native";

import { Video, VideoHandler } from "@/components/Video";
import { VideoSource } from "expo-video";
import { useNavigation } from "expo-router";
import { Container, Header } from "@/components/ui/custom";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { postServices, PostWithRelations } from "@/etc/services/supabase";

interface Post {
  id: number;
  postType: "auction" | "direct_sale";
  videoSource: VideoSource;
}

export default function HomeTab() {
  const insets = useSafeAreaInsets();
  const isScreenActive = useRef(true);
  const navigation = useNavigation();

  const { height: windowHeight } = useWindowDimensions();
  const height = windowHeight - insets.top;
  const viewabilityConfig = useRef({ viewAreaCoveragePercentThreshold: 50 });

  const videosRef = useRef<FlatList<PostWithRelations>>(null);
  const videoRefs = useRef<VideoHandler[]>([]);
  const activeIndex = useRef(0);

  const [posts, setPosts] = useState<PostWithRelations[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchPosts = async () => {
    try {
      setIsLoading(true);
      setError(null);
      const fetchedPosts = await postServices.getPostsForHome();
      setPosts(fetchedPosts);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to fetch posts");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  const renderItem = useCallback(
    (itemProps: ListRenderItemInfo<PostWithRelations>) => {
      // Transform PostWithRelations to Post
      const post: Post = {
        id: itemProps.item.id,
        postType: itemProps.item.type === "auction" ? "auction" : "direct_sale",
        videoSource: {
          uri: itemProps.item.video_url,
          metadata: {
            title: itemProps.item.title,
            artist: itemProps.item.user.name,
          },
        },
      };

      return (
        <Video
          ref={(ref) => {
            if (ref) {
              videoRefs.current[itemProps.index] = ref;
            }
          }}
          item={post}
          comments={itemProps.item.comments.length}
          favorites={itemProps.item.likes.length}
        />
      );
    },
    []
  );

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
      {isLoading ? (
        <ActivityIndicator size="large" color="#fff" style={{ flex: 1 }} />
      ) : error ? (
        <Text style={{ color: "#fff", textAlign: "center", marginTop: 20 }}>
          {error}
        </Text>
      ) : (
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
          refreshControl={
            <RefreshControl refreshing={isLoading} onRefresh={fetchPosts} />
          }
        />
      )}
    </Container>
  );
}
