import React, { Fragment } from "react";
import { Box } from "@/components/ui/box";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { StatusBar } from "expo-status-bar";

interface ContainerProps {
  children: React.ReactNode;
}

const Container = ({ children }: ContainerProps) => {
  const insets = useSafeAreaInsets();
  return (
    <Fragment>
      <Box className="flex-1 bg-black" style={{ paddingTop: insets.top }}>
        <Box className="flex-1 bg-white">{children}</Box>
      </Box>
      <StatusBar style="light" />
    </Fragment>
  );
};

export default Container;
