import React from "react";
import { Redirect, Stack } from "expo-router";
import { useAuth } from "@/etc/contexts/AuthContext";
import { SafeAreaView, Text } from "react-native";

export default function AuthLayout() {
  const { isLoading, session } = useAuth();

  if (isLoading) {
    return (
      <SafeAreaView>
        <Text>Loading</Text>
      </SafeAreaView>
    );
  }

  if (!session) {
    return <Redirect href="/(auth)/signin" />;
  }

  return <Stack />;
}
