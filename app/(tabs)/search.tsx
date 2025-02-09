import React from "react";

import { SearchBar } from "@/components";
import { Container } from "@/components/ui/custom";
import { Box } from "@/components/ui/box";

export default function Search() {
  return (
    <Container>
      <Box className="py-5">
        <SearchBar />
      </Box>
    </Container>
  );
}
