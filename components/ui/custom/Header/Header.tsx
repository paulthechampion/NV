import React from "react";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { HStack } from "../../hstack";
import { Image } from "../../image";
import { Pressable } from "react-native";
import { useAuthStore } from "@/etc/store/authStore";

const Header = () => {
  const insets = useSafeAreaInsets();
  const { signOut } = useAuthStore();

  const handleOnPress = () => {
    signOut();
  };

  return (
    <HStack
      className="absolute bg-red-400 px-6 w-full z-10"
      style={{ top: insets.top + 10 }}
    >
      <HStack className="flex-1 items-center justify-between">
        <Pressable onPress={handleOnPress}>
          <Image
            alt="Profile Picture"
            className="rounded-full bg-white"
            size="md"
            source="https://picsum.photos/200"
          />
        </Pressable>
      </HStack>
    </HStack>
  );
};

export default Header;
