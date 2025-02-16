import { Button, ButtonSpinner, ButtonText } from "@/components/ui/button";
import { HStack } from "@/components/ui/hstack";
import { EyeIcon, EyeOffIcon } from "@/components/ui/icon";
import {
  Toast,
  ToastDescription,
  ToastTitle,
  useToast,
} from "@/components/ui/toast";
import { Image } from "@/components/ui/image";
import { Input, InputField, InputIcon, InputSlot } from "@/components/ui/input";
import { VStack } from "@/components/ui/vstack";
import { useAuthStore } from "@/etc/store/authStore";
import { Link, useRouter } from "expo-router";
import { ErrorMessage, Formik } from "formik";
import React, { Fragment, useState } from "react";
import { SafeAreaView, ScrollView, Text, View } from "react-native";

import * as Yup from "yup";

type LoginInput = {
  email: string;
  password: string;
};

const LoginSchema = Yup.object().shape({
  email: Yup.string()
    .email("Email is invalid")
    .required("Email is required")
    .test({
      name: "email",
      message: "Email is invalid",
      test: (value) => {
        return /^[a-zA-Z0-9._+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,4}$/.test(value);
      },
    }),
  password: Yup.string()
    .required("Password is required")
    .test({
      name: "password",
      message: "Password is invalid",
      test: (value) => {
        return value.length >= 6;
      },
    }),
});

const SignIn = () => {
  const router = useRouter();
  const toast = useToast();
  const { isLoading, signIn } = useAuthStore();

  const [showPassword, setShowPassword] = useState(false);

  const initialValues: LoginInput = {
    email: "",
    password: "",
  };

  const [visibleToastId, setVisibleToastId] = useState<string>("");
  const errorToast = ({ message }: { message: string }) => {
    const toastId = Math.random();
    setVisibleToastId(`${toastId}`);
    toast.show({
      id: `${toastId}`,
      placement: "bottom",
      duration: 10000,
      render: ({ id }) => {
        const uniqueToastId = "toast-" + id;
        return (
          <Toast
            nativeID={uniqueToastId}
            action="warning"
            variant="solid"
            className="bg-gold"
          >
            <ToastTitle>Error logging in.</ToastTitle>
            <ToastDescription>{message}</ToastDescription>
          </Toast>
        );
      },
    });
  };

  const showErrorToast = (message: string) => {
    if (!toast.isActive(visibleToastId)) {
      errorToast({ message });
    }
  };

  const onSubmit = async (values: LoginInput) => {
    console.log("was i called ");
    try {
      await signIn({
        email: values.email,
        password: values.password,
      });
      router.replace("/");
    } catch (error) {
      showErrorToast(`${error}`);
    }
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
            <Formik
              initialValues={initialValues}
              validationSchema={LoginSchema}
              onSubmit={onSubmit}
            >
              {(form) => (
                <Fragment>
                  <VStack space="xs">
                    <Input className="h-[60] rounded">
                      <InputField
                        autoCapitalize="none"
                        className="font-montserrat-light text-xs"
                        keyboardType="email-address"
                        placeholder="Email"
                        onBlur={form.handleBlur("email")}
                        onChangeText={form.handleChange("email")}
                        value={form.values.email}
                      />
                    </Input>
                    <ErrorMessage
                      name="email"
                      render={(msg) => (
                        <Text className="text-red-500 text-xs">{msg}</Text>
                      )}
                    />
                  </VStack>

                  <VStack space="xs">
                    <Input className="h-[60] rounded-lg">
                      <InputField
                        className="font-montserrat-light text-xs"
                        placeholder="Password"
                        type={showPassword ? "text" : "password"}
                        onBlur={form.handleBlur("password")}
                        onChangeText={form.handleChange("password")}
                        value={form.values.password}
                      />
                      <InputSlot
                        className="pr-3"
                        onPress={onPressPasswordToggle}
                      >
                        <InputIcon as={showPassword ? EyeIcon : EyeOffIcon} />
                      </InputSlot>
                    </Input>
                    <ErrorMessage
                      name="password"
                      render={(msg) => (
                        <Text className="text-red-500 text-xs">{msg}</Text>
                      )}
                    />
                  </VStack>

                  <Button
                    size="xl"
                    className="h-[60] rounded-lg"
                    onPress={() => form.handleSubmit()}
                    disabled={isLoading}
                  >
                    {isLoading ? (
                      <ButtonSpinner size="small" className="color-gold" />
                    ) : (
                      <ButtonText className="text-xs color-gold">
                        Log in
                      </ButtonText>
                    )}
                  </Button>
                </Fragment>
              )}
            </Formik>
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
