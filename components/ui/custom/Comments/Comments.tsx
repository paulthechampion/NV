import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { HStack } from "../../hstack";
import { Text } from "../../text";
import { formatComments } from "@/etc/utils";

const Comments = ({ comments = 0 }) => (
  <HStack className="bg-gray-200 rounded-md items-center px-2 py-1" space="xs">
    <Ionicons name="chatbubble-outline" size={12} color="black" />
    <Text className="text-black font-montserrat-light text-sm">
      {formatComments(comments)}
    </Text>
  </HStack>
);

export default Comments;
