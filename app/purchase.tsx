import React, { useMemo, useState } from "react";
import { ScrollView, TouchableOpacity } from "react-native";
import { useRouter } from "expo-router";

import { Box } from "@/components/ui/box";
import {
  Comments,
  Container,
  Likes,
  Rating,
  Spacer,
} from "@/components/ui/custom";
import { HStack } from "@/components/ui/hstack";
import { ChevronDownIcon, ChevronLeftIcon, Icon } from "@/components/ui/icon";
import { Image } from "@/components/ui/image";
import { Text } from "@/components/ui/text";
import { VStack } from "@/components/ui/vstack";
import {
  Avatar,
  AvatarFallbackText,
  AvatarImage,
} from "@/components/ui/avatar";
import { Button, ButtonIcon, ButtonText } from "@/components/ui/button";
import { formatCurrency, getRandomAmount } from "@/etc/utils";
import { Divider } from "@/components/ui/divider";
import { Input, InputField, InputSlot } from "@/components/ui/input";
import { Ionicons } from "@expo/vector-icons";

const AvatarCard = () => {
  return (
    <HStack className="items-center py-4" space="xl">
      <Avatar size="md">
        <AvatarFallbackText>Festus Season</AvatarFallbackText>
        <AvatarImage source={{ uri: "https://picsum.photos/200" }} />
      </Avatar>
      <VStack className="flex-1" space="xs">
        <Text className="font-montserrat-bold">FESTUS SEASON</Text>
        <Text className="text-xs text-gray-500">
          23 minisota avenue austrai, bangledash
        </Text>
      </VStack>
      <Button
        variant="outline"
        action="secondary"
        size="xl"
        className="rounded-full p-3.5"
      >
        <ButtonIcon as={ChevronDownIcon} />
      </Button>
    </HStack>
  );
};

export default function PurchaseScreen() {
  const router = useRouter();

  const [isPurchased, setIsPurchased] = useState(false);
  const price = useMemo(() => getRandomAmount(500, 10000), []);

  const handleOnPurchase = () => {
    setIsPurchased(true);
  };

  return (
    <Container>
      <ScrollView>
        <Spacer size={8} />
        <HStack className="px-6">
          <TouchableOpacity onPress={() => router.back()}>
            <HStack className="items-center" space="sm">
              <Icon as={ChevronLeftIcon} className="w-6 h-6" />
              <Text className="text-xl font-montserrat-semibold text-black">
                NEO VISION PURCHASE
              </Text>
            </HStack>
          </TouchableOpacity>
        </HStack>
        <VStack className="flex-1 items-center px-6 py-4" space="xl">
          <Box className="h-[350] w-full bg-gray-400 rounded-lg">
            <Image
              source={{
                uri: "https://picsum.photos/1024",
              }}
              className="h-full w-full rounded-lg"
            />
          </Box>
          <HStack space="md" className="w-full items-center">
            <Likes likes={0} />
            <Rating rate={4} />
            <Comments comments={1} />
          </HStack>
          <AvatarCard />
          <HStack className="items-end justify-between w-full">
            <VStack>
              <Text className="font-montserrat-bold text-xl">
                Imperial Knight
              </Text>
              <Text className="font-montserrat-regular text-xs">
                Art by King of Sudan Abdullah s.
              </Text>
            </VStack>
            <TouchableOpacity>
              <Text className="font-montserrat-bold text-xs">More info</Text>
            </TouchableOpacity>
          </HStack>
          <HStack className="items-center justify-between w-full">
            <VStack>
              <Text className="font-montserrat-bold text-xl">
                {formatCurrency(price)}
              </Text>
              <Text className="text-sm text-gray-500">10% off</Text>
            </VStack>
          </HStack>
        </VStack>
        <Spacer size={16} />
        <HStack className="px-6 justify-between w-full">
          <Button
            className="bg-gold flex-1 h-20 shadow disabled:opacity-70"
            action="primary"
            size="xl"
            disabled={isPurchased}
            onPress={handleOnPurchase}
          >
            <ButtonText
              className="font-montserrat-bold text-black"
              style={{ color: isPurchased ? "#ffffff" : "#0000000" }}
            >
              PURCHASE
            </ButtonText>
          </Button>
        </HStack>
        <Spacer size={20} />
      </ScrollView>
    </Container>
  );
}
