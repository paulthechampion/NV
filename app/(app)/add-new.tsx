import { CustomTab, SearchBar } from "@/components";

import { Box } from "@/components/ui/box";
import { VStack } from "@/components/ui/vstack";

import React from "react";
import { SafeAreaView } from "react-native";

const AddNew = () => {
  return (
    <SafeAreaView className="flex-1">
      <Box className="flex-1">
        <VStack></VStack>
      </Box>
      <CustomTab path="add-new" />
    </SafeAreaView>
  );
};

export default AddNew;
