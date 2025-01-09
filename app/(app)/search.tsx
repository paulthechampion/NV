import { SearchBar } from "@/components";
import { CustomTab } from "@/components/CustomTab";
import { Box } from "@/components/ui/box";
import { VStack } from "@/components/ui/vstack";

import React from "react";
import { SafeAreaView } from "react-native";

export default function Search() {
  return (
    <SafeAreaView className="flex-1">
      <Box className="flex-1">
        <VStack>
          <SearchBar />
        </VStack>
      </Box>
      <CustomTab />
    </SafeAreaView>
  );
}
