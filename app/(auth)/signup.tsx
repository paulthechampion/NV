import { Button, ButtonText } from "@/components/ui/button";
import { HStack } from "@/components/ui/hstack";
import { EyeIcon, EyeOffIcon } from "@/components/ui/icon";
import { Image } from "@/components/ui/image";
import { Input, InputField, InputIcon, InputSlot } from "@/components/ui/input";
import { VStack } from "@/components/ui/vstack";
import { Ionicons } from "@expo/vector-icons";
import { Link } from "expo-router";
import React from "react";
import { SafeAreaView, ScrollView, Text, View } from "react-native";

export default function SignUp() {
  const [showPassword, setShowPassword] = React.useState(false);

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
          <VStack space="md">
            <Text className="text-center font-montserrat-medium text-[24px]">
              Create an Account
            </Text>
            <Text className="text-center font-montserrat-light text-xs">
              Register now to discover an exclusive selection of luxury items
              tailored to your taste.
            </Text>
          </VStack>
          <View className="w-full h-[20]" />
          <VStack space="lg">
            <Input className="h-[60] rounded-lg">
              <InputField
                className="font-montserrat-light text-xs"
                placeholder="Full Name"
                keyboardType="default"
                autoCapitalize="none"
              />
            </Input>

            <Input className="h-[60] rounded-lg">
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

            <Input className="h-[60] rounded-lg">
              <InputField
                className="font-montserrat-light text-xs"
                placeholder="Confirm Password"
                type={showPassword ? "text" : "password"}
              />
            </Input>

            <Button size="xl" className="h-[60] rounded-lg">
              <ButtonText className="text-xs color-gold">Sign up</ButtonText>
            </Button>

            <Text className="text-center font-montserrat-medium text-xs">
              or
            </Text>

            <Button
              variant="outline"
              className="rounded-lg border border-[#DADADA] h-[60] items-center justify-between px-3"
            >
              <Text className="font-montserrat-light text-xs">
                Sign up with Google
              </Text>
              <Image
                size="xs"
                source={require("@/assets/images/google-icon-small.png")}
              />
            </Button>
            <Button
              variant="outline"
              className="rounded-lg border border-[#DADADA] h-[60] items-center justify-between px-3"
            >
              <Text className="font-montserrat-light text-xs">
                Sign up with Apple
              </Text>
              <Image
                size="xs"
                source={require("@/assets/images/apple-icon-small.png")}
              />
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
                <Link href="/signin" className="text-xs font-extra">
                  Log In
                </Link>
              </HStack>
            </VStack>
          </VStack>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
