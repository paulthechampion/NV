import { VStack } from "@/components/ui/vstack";
import React from "react";
import { SafeAreaView, Text } from "react-native";

export default function NotificationsScreen() {
  return (
    <SafeAreaView className="flex-1">
      <VStack className="items-center">
        <Text>Notifications</Text>
      </VStack>
    </SafeAreaView>
  );
}
