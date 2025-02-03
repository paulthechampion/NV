import React from "react";
import { Pressable, View } from "react-native";
import { HStack } from "./ui/hstack";
import { Image } from "./ui/image";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { router } from "expo-router";
import { HomeTabIcon, SearchTabIcon } from "./ui/custom";
import { Colors } from "@/etc/theme/colors";
import AddTabIcon from "./ui/custom/icons/AddTabIcon";

export const CUSTOM_TAB_HEIGHT = 72;

interface CustomTabProps {
  path: string;
  onPress?: () => {};
}

const CustomTab: React.FC<CustomTabProps> = ({ path, onPress }) => {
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
      case "add-new":
        router.navigate("/add-new");
        break;
      default:
        break;
    }
  };

  return (
    <View
      className="px-6 py-4 absolute left-0 right-0 w-full"
      style={{
        bottom: insets.bottom,
      }}
    >
      <View style={{ height: CUSTOM_TAB_HEIGHT }}>
        <View className="bg-black absolute w-full h-full opacity-80 rounded-full" />
        <HStack className="w-full items-center justify-around">
          <Pressable
            className="p-4 items-center"
            onPress={() => handlePress("home")}
          >
            <HomeTabIcon
              fillColor={path === "home" ? Colors.gold : Colors.white}
            />
          </Pressable>

          <Pressable
            className="p-4 items-center"
            onPress={() => handlePress("search")}
          >
            <SearchTabIcon
              fillColor={path === "search" ? Colors.gold : Colors.white}
            />
          </Pressable>

          <Pressable
            className="p-4 items-center"
            onPress={() => handlePress("add-new")}
          >
            <AddTabIcon
              fillColor={path === "add-new" ? Colors.gold : Colors.white}
            />
          </Pressable>

          <Pressable className="p-4 items-center">
            <Image
              alt="Notification"
              source={require("@/assets/images/notification-tab-icon.png")}
              className="w-[40] h-[40]"
              resizeMode="contain"
            />
          </Pressable>

          <Pressable className="p-4 items-center">
            <Image
              alt="Message"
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
