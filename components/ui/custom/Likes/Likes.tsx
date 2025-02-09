import React from "react";
import { Ionicons } from "@expo/vector-icons";

import { HStack } from "../../hstack";
import { Text } from "../../text";

const Likes = ({ likes = 0 }) => (
  <HStack className="bg-gray-200 rounded-md items-center px-2 py-1" space="xs">
    <Ionicons name="heart-outline" size={12} color="black" />
    <Text className="text-black font-montserrat-light text-sm">
      {likes} like{likes != 1 ? "s" : ""}
    </Text>
  </HStack>
);

export default Likes;
