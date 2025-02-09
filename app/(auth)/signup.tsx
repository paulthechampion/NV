import { Button, ButtonSpinner, ButtonText } from "@/components/ui/button";
import { HStack } from "@/components/ui/hstack";
import { EyeIcon, EyeOffIcon } from "@/components/ui/icon";
import { Image } from "@/components/ui/image";
import { Input, InputField, InputIcon, InputSlot } from "@/components/ui/input";
import { VStack } from "@/components/ui/vstack";
import { Link, useRouter } from "expo-router";
import React, { Fragment } from "react";
import { SafeAreaView, ScrollView, Text, View } from "react-native";
import { Formik, ErrorMessage } from "formik";
import * as Yup from "yup";
import { supabase } from "@/etc/services/supabase";
import { userStore } from "@/etc/store/userStore";

type SignUpInput = {
  fullName: string;
  email: string;
  password: string;
  confirmPassword: string;
};

const SignupSchema = Yup.object().shape({
  fullName: Yup.string().required("Full name is required"),
  email: Yup.string()
    .email("Invalid email")
    .required("Required")
    .test({
      name: "Valid",
      message: "Invalid email",
      test: (value) => {
        return /^[a-zA-Z0-9._+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,4}$/.test(value);
      },
    })
    .test({
      name: "unique",
      message: "Email already exists",
      test: async (value) => {
        const { data } = await supabase
          .from("users")
          .select("email")
          .eq("email", value)
          .single();

        if (!data) return true;

        return false;
      },
    }),
  password: Yup.string()
    .required("Required")
    .test({
      name: "password",
      message: "Password is invalid",
      test: (value) => {
        return value.length >= 6;
      },
    }),
  confirmPassword: Yup.string()
    .oneOf([Yup.ref("password")], "Passwords must match")
    .required("Required"),
});

export default function SignUp() {
  const router = useRouter();

  const { isLoading, createAccount: register } = userStore();

  const [showPassword, setShowPassword] = React.useState(false);

  const initialValues: SignUpInput = {
    fullName: "",
    email: "",
    password: "",
    confirmPassword: "",
  };

  const onSubmit = async (values: SignUpInput) => {
    await register(values);
    router.replace("/");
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
            <Formik
              initialValues={initialValues}
              validationSchema={SignupSchema}
              onSubmit={onSubmit}
            >
              {({ ...formProps }) => (
                <Fragment>
                  <VStack>
                    <Input className="h-[60] rounded-lg m-0">
                      <InputField
                        className="font-montserrat-light text-xs m-0"
                        placeholder="Full Name"
                        keyboardType="default"
                        autoCapitalize="none"
                        onChangeText={formProps.handleChange("fullName")}
                        onBlur={formProps.handleBlur("fullName")}
                        value={formProps.values.fullName}
                      />
                    </Input>
                    <ErrorMessage
                      name="fullName"
                      render={(msg) => (
                        <Text className="text-red-500 text-xs">{msg}</Text>
                      )}
                    />
                  </VStack>

                  <VStack>
                    <Input className="h-[60] rounded-lg">
                      <InputField
                        className="font-montserrat-light text-xs"
                        placeholder="Email"
                        keyboardType="email-address"
                        autoCapitalize="none"
                        onChangeText={formProps.handleChange("email")}
                        onBlur={formProps.handleBlur("email")}
                        value={formProps.values.email}
                      />
                    </Input>
                    <ErrorMessage
                      name="email"
                      render={(msg) => (
                        <Text className="text-red-500 text-xs">{msg}</Text>
                      )}
                    />
                  </VStack>

                  <VStack>
                    <Input className="h-[60] rounded-lg">
                      <InputField
                        className="font-montserrat-light text-xs"
                        placeholder="Password"
                        type={showPassword ? "text" : "password"}
                        onChangeText={formProps.handleChange("password")}
                        onBlur={formProps.handleBlur("password")}
                        value={formProps.values.password}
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

                  <VStack>
                    <Input className="h-[60] rounded-lg">
                      <InputField
                        className="font-montserrat-light text-xs"
                        placeholder="Confirm Password"
                        type={showPassword ? "text" : "password"}
                        onChangeText={formProps.handleChange("confirmPassword")}
                        onBlur={formProps.handleBlur("confirmPassword")}
                        value={formProps.values.confirmPassword}
                      />
                    </Input>
                    <ErrorMessage
                      name="confirmPassword"
                      render={(msg) => (
                        <Text className="text-red-500 text-xs">{msg}</Text>
                      )}
                    />
                  </VStack>

                  <Button
                    size="xl"
                    className="h-[60] rounded-lg disabled:opacity-50"
                    onPress={() => formProps.handleSubmit()}
                    disabled={!formProps.isValid || isLoading}
                  >
                    {isLoading ? (
                      <ButtonSpinner size="small" />
                    ) : (
                      <ButtonText className="text-xs color-gold">
                        Sign up
                      </ButtonText>
                    )}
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
                      alt="google-icon"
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
                      alt="apple-icon"
                      size="xs"
                      source={require("@/assets/images/apple-icon-small.png")}
                    />
                  </Button>

                  <VStack space="lg">
                    <Text className="text-xs font-montserrat-light text-center">
                      By Signing Up I agree to Siphile’s Terms of service and
                      Privacy Policy.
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
                </Fragment>
              )}
            </Formik>
          </VStack>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
