import { CustomTab } from "@/components/CustomTab";
import React from "react";
import { ImageBackground, StyleSheet, View } from "react-native";

export default function HomeTab() {
  return (
    <View className="flex-1 w-full h-full">
      <ImageBackground
        source={require("@/assets/images/home-sample-bg.png")}
        style={StyleSheet.absoluteFillObject}
      />
      <CustomTab />
    </View>
  );
}
