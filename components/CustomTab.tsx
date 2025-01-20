import React from "react";
import { Pressable, View } from "react-native";
import { HStack } from "./ui/hstack";
import { Image } from "./ui/image";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { router } from "expo-router";

const CustomTab = ({ path }: { path: string }) => {
  const insets = useSafeAreaInsets();

  const handlePress = (route: string) => {
    if (path === route) return;

    switch (route) {
      case "home":
        router.navigate("/");
        break;
      case "search":
        router.navigate("/search");
        break;
      default:
        break;
    }
  };

  return (
    <View
      className="px-6 py-4 absolute left-0 right-0 h-76 w-full"
      style={{
        bottom: insets.bottom + 10,
      }}
    >
      <View>
        <View className="bg-black absolute w-full h-full opacity-80 rounded-full" />
        <HStack className="w-full items-center">
          <Pressable
            className="p-4 items-center"
            onPress={() => handlePress("home")}
          >
            <Image
              source={require("@/assets/images/home-tab-icon.png")}
              className="w-[40] h-[40]"
              resizeMode="contain"
            />
          </Pressable>

          <Pressable
            className="p-4 items-center"
            onPress={() => handlePress("search")}
          >
            <Image
              source={require("@/assets/images/search-tab-icon.png")}
              className="w-[40] h-[40]"
              resizeMode="contain"
            />
          </Pressable>

          <Pressable className="p-4 items-center">
            <Image
              source={require("@/assets/images/add-tab-icon.png")}
              className="w-[40] h-[40]"
              resizeMode="contain"
            />
          </Pressable>

          <Pressable className="p-4 items-center">
            <Image
              source={require("@/assets/images/notification-tab-icon.png")}
              className="w-[40] h-[40]"
              resizeMode="contain"
            />
          </Pressable>

          <Pressable className="p-4 items-center">
            <Image
              source={require("@/assets/images/message-tab-icon.png")}
              className="w-[40] h-[40]"
              resizeMode="contain"
            />
          </Pressable>
        </HStack>
      </View>
    </View>
  );
};

export default CustomTab;
