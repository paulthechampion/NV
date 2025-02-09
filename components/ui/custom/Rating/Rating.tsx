import React from "react";
import { HStack } from "../../hstack";
import { Box } from "../../box";
import { Ionicons } from "@expo/vector-icons";

const Rating = ({ rate = 0 }) => (
  <HStack className="w-[155] justify-around items-center bg-gray-200 rounded-md  px-2 py-1">
    {Array.from({ length: 5 }).map((_, idx) => (
      <Box key={idx} className="w-6 h-6 items-center justify-center">
        <Ionicons
          name={`${idx < rate ? "star" : "star-outline"}`}
          size={12}
          color="black"
        />
      </Box>
    ))}
  </HStack>
);

export default Rating;
