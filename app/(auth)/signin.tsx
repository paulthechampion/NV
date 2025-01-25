import { Button, ButtonText } from "@/components/ui/button";
import { HStack } from "@/components/ui/hstack";
import { EyeIcon, EyeOffIcon } from "@/components/ui/icon";
import { Image } from "@/components/ui/image";
import { Input, InputField, InputIcon, InputSlot } from "@/components/ui/input";
import { VStack } from "@/components/ui/vstack";
import { useAuthStore } from "@/etc/store/authStore";
import { Ionicons } from "@expo/vector-icons";
import { Link, router } from "expo-router";
import { StatusBar } from "expo-status-bar";
import React, { useEffect, useState } from "react";
import {
  SafeAreaView,
  ScrollView,
  Text,
  useColorScheme,
  View,
} from "react-native";

const SignIn = () => {
  const { signIn } = useAuthStore();

  const [input, setInput] = useState<{
    email: string;
    password: string;
  } | null>(null);

  const [showPassword, setShowPassword] = useState(false);

  const onPressLogin = () => {
    // if (input?.email && input?.password) {
    signIn({
      email: input?.email || "test@nv.com",
      password: input?.password || "texttext",
    }).then(() => {
      router.replace("/(app)");
    });
  };

  const onPressPasswordToggle = () => {
    setShowPassword((prev) => !prev);
  };

  return (
    <SafeAreaView className="flex-1">
      <ScrollView bounces={false} className="flex-1">
        <View className="w-full h-[20]" />
        <Text
          style={{
            textAlign: "center",
            fontSize: 36,
            fontFamily: "Kenia-Regular",
          }}
        >
          NV
        </Text>
        <View className="flex-1 px-6">
          <Text className="text-center font-montserrat-medium text-[24px]">
            Welcome back
          </Text>
          <View className="w-full h-[49]" />
          <VStack space="lg">
            <Input className="h-[60] rounded">
              <InputField
                className="font-montserrat-light text-xs"
                placeholder="Email"
                keyboardType="email-address"
                autoCapitalize="none"
              />
            </Input>

            <Input className="h-[60] rounded-lg">
              <InputField
                className="font-montserrat-light text-xs"
                placeholder="Password"
                type={showPassword ? "text" : "password"}
              />
              <InputSlot className="pr-3" onPress={onPressPasswordToggle}>
                <InputIcon as={showPassword ? EyeIcon : EyeOffIcon} />
              </InputSlot>
            </Input>

            <Button
              size="xl"
              className="h-[60] rounded-lg"
              onPress={onPressLogin}
            >
              <ButtonText className="text-xs color-gold">Log in</ButtonText>
            </Button>

            <Text className="text-center font-montserrat-medium text-xs">
              or
            </Text>

            <Button
              variant="outline"
              className="rounded-lg border border-[#DADADA] h-[60] items-center justify-between px-3"
            >
              <Text className="font-montserrat-light text-xs">
                Login with Google
              </Text>
              <Image
                alt="google-icon"
                size="xs"
                source={require("@/assets/images/google-icon-small.png")}
              />
            </Button>
            <Button
              variant="outline"
              className="rounded-lg border border-[#DADADA] h-[60] items-center justify-between px-3"
            >
              {/* <HStack > */}
              <Text className="font-montserrat-light text-xs">
                Login with Apple
              </Text>
              <Image
                alt="apple-icon"
                size="xs"
                source={require("@/assets/images/apple-icon-small.png")}
              />
              {/* </HStack> */}
            </Button>

            <VStack space="lg">
              <Text className="text-xs font-montserrat-light text-center">
                By Signing Up I agree to Siphile’s Terms of service and Privacy
                Policy.
              </Text>
              <HStack className="items-center justify-center">
                <Text className="text-xs font-montserrat-light text-center">
                  I have don't have an account.
                </Text>
                <Link href="/signup" className="text-xs font-extra">
                  Sign up
                </Link>
              </HStack>
            </VStack>
          </VStack>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default SignIn;
