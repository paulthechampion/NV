import React from "react";
import { SafeAreaView, Text } from "react-native";
import { VStack } from "@/components/ui/vstack";

export default function MessagesScreen() {
  return (
    <SafeAreaView className="flex-1">
      <VStack className="items-center">
        <Text>Messages</Text>
      </VStack>
    </SafeAreaView>
  );
}
