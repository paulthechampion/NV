import React from "react";

import { HStack } from "./ui/hstack";
import { SearchIcon } from "./ui/icon";
import { Input, InputField, InputIcon, InputSlot } from "./ui/input";

export const SEARCH_BAR_HEIGHT = 42;

const SearchBar = () => {
  return (
    <HStack className="px-4">
      <Input
        className="flex-1 rounded-full bg-gray-300"
        style={{ height: SEARCH_BAR_HEIGHT }}
      >
        <InputSlot className="pl-4">
          <InputIcon as={SearchIcon} color="black" />
        </InputSlot>
        <InputField />
      </Input>
    </HStack>
  );
};

export default SearchBar;
