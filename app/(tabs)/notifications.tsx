import React from "react";
import { FlatList, Text } from "react-native";

import { Box } from "@/components/ui/box";
import { Container } from "@/components/ui/custom";
import {
  Avatar,
  AvatarFallbackText,
  AvatarImage,
} from "@/components/ui/avatar";
import { HStack } from "@/components/ui/hstack";
import { VStack } from "@/components/ui/vstack";

const notifications: NVNotification[] = [
  {
    id: 1,
    type: "like",
    user: {
      id: 1,
      displayName: "Nathan Vargas",
      image: "https://picsum.photos/50",
    },
    post: {
      id: 1,
      title: "Lorem ipsum dolor sit amet",
      price: 0,
      type: "auction",
    },
    createdAt: new Date(),
  },
  {
    id: 2,
    type: "follow",
    createdAt: new Date(),
    user: {
      id: 2,
      displayName: "John Doe",
      image: "https://picsum.photos/50",
    },
  },
  {
    id: 3,
    type: "comment",
    user: {
      id: 3,
      displayName: "Jane Doe",
      image: "https://picsum.photos/50",
    },
    post: {
      id: 2,
      title: "Lorem ipsum dolor sit amet",
      price: 0,
      type: "auction",
    },
    createdAt: new Date(),
  },
  {
    id: 4,
    type: "mention",
    user: {
      id: 4,
      displayName: "Alice Smith",
      image: "https://picsum.photos/50",
    },
    post: {
      id: 3,
      title: "Lorem ipsum dolor sit amet",
      price: 0,
      type: "auction",
    },
    createdAt: new Date(),
  },
  {
    id: 5,
    type: "repost",
    user: {
      id: 5,
      displayName: "Bob Johnson",
      image: "https://picsum.photos/50",
    },
    post: {
      id: 4,
      title: "Lorem ipsum dolor sit amet",
      price: 0,
      type: "auction",
    },
    createdAt: new Date(),
  },
  {
    id: 6,
    type: "won_bid",
    createdAt: new Date(),
    user: {
      id: 6,
      displayName: "Eve Williams",
      image: "https://picsum.photos/50",
    },
    post: {
      id: 5,
      title: "",
      price: 0,
      type: "auction",
    },
  },
];

const NotificationImage = () => {
  return (
    <Avatar size="md">
      <AvatarFallbackText>NV</AvatarFallbackText>
      <AvatarImage source={{ uri: "https://picsum.photos/50" }} />
    </Avatar>
  );
};

const NotificationCard = ({
  notification,
}: {
  notification: NVNotification;
}) => {
  const renderBasedOnType = () => {
    switch (notification.type) {
      case "like":
        return (
          <Text numberOfLines={2} className="text-md">
            <Text className="font-bold">{notification.user.displayName}</Text>{" "}
            liked your post
          </Text>
        );
      case "follow":
        return (
          <Text numberOfLines={2} className="text-md">
            <Text className="font-bold">{notification.user.displayName}</Text>{" "}
            requested to follow you
          </Text>
        );
      case "comment":
        return (
          <Text numberOfLines={3} className="text-md">
            <Text className="font-bold">{notification.user.displayName}</Text>{" "}
            commented on your Post{"\n"}"{notification.post?.title}"
          </Text>
        );
      case "mention":
        return (
          <Text numberOfLines={3} className="text-md">
            <Text className="font-bold">{notification.user.displayName}</Text>{" "}
            mentioned you in a post
          </Text>
        );
      case "repost":
        return (
          <Text numberOfLines={3} className="text-md">
            <Text className="font-bold">{notification.user.displayName}</Text>{" "}
            reposted your post
          </Text>
        );
      case "won_bid":
        return (
          <Text numberOfLines={3} className="text-md">
            <Text className="font-bold">{notification.user.displayName}</Text>{" "}
            won a bid on your post
          </Text>
        );
      default:
        return (
          <Text numberOfLines={3} className="text-md">
            <Text className="font-bold">{notification.user.displayName}</Text>{" "}
            liked your post
          </Text>
        );
    }
  };
  return (
    <Box className="bg-white rounded-lg p-4 mb-4">
      <HStack space="lg">
        <NotificationImage />
        <VStack className="py-1 justify-between min-h-16">
          <HStack space="sm">{renderBasedOnType()}</HStack>
          <Text className="text-gray-500">2 hours ago</Text>
        </VStack>
      </HStack>
    </Box>
  );
};

export default function NotificationsScreen() {
  const renderItem = ({ item }) => <NotificationCard notification={item} />;
  return (
    <Container>
      <Box className="py-5 px-6">
        <Text>Notifications</Text>
      </Box>
      <FlatList data={notifications} renderItem={renderItem} />
    </Container>
  );
}
