import { CustomTab, SearchBar } from "@/components";

import { Box } from "@/components/ui/box";
import { VStack } from "@/components/ui/vstack";

import React from "react";
import { SafeAreaView } from "react-native";

export default function Search() {
  return (
    <SafeAreaView className="flex-1">
      <VStack className="flex-1">
        <SearchBar />
      </VStack>
      <CustomTab path="search" />
    </SafeAreaView>
  );
}
