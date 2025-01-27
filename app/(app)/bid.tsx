import { Text } from "@/components/ui/text";
import { VStack } from "@/components/ui/vstack";
import React from "react";
import { SafeAreaView } from "react-native";

export default function BidScreen() {
  return (
    <SafeAreaView className="flex-1">
      <VStack className="items-center">
        <Text>Bid</Text>
      </VStack>
    </SafeAreaView>
  );
}
