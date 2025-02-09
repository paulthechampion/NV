import React from "react";
import { Text } from "react-native";

import { Box } from "@/components/ui/box";
import { Container } from "@/components/ui/custom";

export default function NotificationsScreen() {
  return (
    <Container>
      <Box className="py-5 px-6">
        <Text>Notifications</Text>
      </Box>
    </Container>
  );
}
