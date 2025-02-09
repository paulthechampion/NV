import React from "react";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { HStack } from "../../hstack";
import { Image } from "../../image";
import { Pressable } from "react-native";
import { useAuthStore } from "@/etc/store/authStore";
import { useRouter } from "expo-router";

const Header = () => {
  const router = useRouter();
  const { signOut } = useAuthStore();

  const handleOnPress = async () => {
    await signOut();
    router.replace("/signin");
  };

  return (
    <HStack className="absolute px-6 pt-5 w-full z-10">
      <HStack className="flex-1 items-center justify-between">
        <Pressable onPress={handleOnPress}>
          <Image
            alt="Profile Picture"
            className="rounded-full bg-white"
            size="sm"
            source="https://picsum.photos/200"
          />
        </Pressable>
      </HStack>
    </HStack>
  );
};

export default Header;
