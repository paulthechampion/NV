import React from "react";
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

  const bids = Array.from([
    "Emilia Jones",
    "Ashley Arse",
    "Samantha Jones",
    "Jack Jones",
    "Clark Kent",
    "Bruce Wayne",
    "Tony Stark",
  ]).map((name) => {
    return {
      name,
      amount: getRandomAmount(),
      time: "9D 14H 27M 02S",
      photo: "https://picsum.photos/200?random=" + Math.random(),
    };
  });

  const higehestBid = bids.reduce((prev, current) =>
    prev.amount > current.amount ? prev : current
  );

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
                {formatCurrency(higehestBid.amount)}
              </Text>
              <Text className="text-sm text-gray-500">Current Bid</Text>
            </VStack>
            <VStack className="items-end">
              <Text className="text-lg text-gray-500 line-through">
                10D 14H 27M 02S
              </Text>
              <Text className="text-sm text-gray-500">Auction Ends</Text>
            </VStack>
          </HStack>
          <VStack space="md">
            {bids.map((_, index) => (
              <HStack
                key={index}
                className="w-full items-center justify-between"
              >
                <HStack space="lg">
                  <Avatar size="md">
                    <AvatarFallbackText>{_.name}</AvatarFallbackText>
                    <AvatarImage source={{ uri: _.photo }} />
                  </Avatar>
                  <VStack space="xs">
                    <Text className="font-montserrat-bold">{_.name}</Text>
                    <Text className="text-xs text-gray-500">{_.time}</Text>
                  </VStack>
                </HStack>
                <Text className="text-xl font-montserrat-bold text-black">
                  {formatCurrency(_.amount)}
                </Text>
              </HStack>
            ))}
          </VStack>
        </VStack>
        <Divider />
        <HStack className="px-6 py-4 justify-between items-center w-full">
          <VStack className="w-1/3">
            <Text className="text-sm text-gray-500">Highest Bid</Text>
            <Text className="font-montserrat-bold text-lg">
              {formatCurrency(higehestBid.amount)}
            </Text>
          </VStack>
          <HStack space="sm" className="justify-end w-2/3">
            <Input size="md" className="w-1/2">
              <InputSlot className="px-2">
                <Text className="font-montserrat-bold">$</Text>
              </InputSlot>
              <InputField
                className="pl-0 font-montserrat-bold"
                keyboardType="numeric"
              />
            </Input>
            <Button className="bg-gold" action="primary" size="md">
              <ButtonText className="font-montserrat-bold text-black">
                PLACE BID
              </ButtonText>
            </Button>
          </HStack>
        </HStack>
        <Divider />
        <Spacer size={20} />
      </ScrollView>
    </Container>
  );
}
