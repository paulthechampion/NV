import React, { Fragment, useMemo } from 'react'
import { ActivityIndicator, ScrollView, TouchableOpacity } from 'react-native'
import { useLocalSearchParams, useRouter } from 'expo-router'

import { Box } from '@/components/ui/box'
import {
  Comments,
  Container,
  CountdownTimer,
  Likes,
  Rating,
  Spacer,
} from '@/components/ui/custom'
import { HStack } from '@/components/ui/hstack'
import { ChevronDownIcon, ChevronLeftIcon, Icon } from '@/components/ui/icon'
import { Image } from '@/components/ui/image'
import { Text } from '@/components/ui/text'
import { VStack } from '@/components/ui/vstack'
import { Avatar, AvatarFallbackText, AvatarImage } from '@/components/ui/avatar'
import { Button, ButtonIcon, ButtonText } from '@/components/ui/button'
import { formatCurrency } from '@/etc/utils'
import { Divider } from '@/components/ui/divider'
import { Input, InputField, InputSlot } from '@/components/ui/input'
import useBids from '@/etc/hooks/useBids'
import _ from 'lodash'
import { usePost } from '@/etc/hooks'

const AvatarCard = ({ user }: {user: User }) => {
  return (
    <HStack className="items-center py-4" space="xl">
      <Avatar size="md">
        <AvatarFallbackText>{user.name}</AvatarFallbackText>
        <AvatarImage source={{ uri: 'https://picsum.photos/200' }} />
      </Avatar>
      <VStack className="flex-1" space="xs">
        <Text className="font-montserrat-bold">{user.name}</Text>
        <Text className="text-xs text-gray-500">
          {user.address ?? "23 minisota avenue austrai, bangledas"}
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
  )
}

export default function BidScreen() {
  const params = useLocalSearchParams()
  const router = useRouter()
  const { post, loading: isLoadingPost } = usePost({
    postId: _.toNumber(params.id),
  })
  const { bids, loading: isLoadingBids } = useBids({
    postId: _.toNumber(params.id),
  })

  const highestBid = useMemo(() => {
    if (bids.length > 0) {
      return bids.reduce((prev, current) =>
        prev.price > current.price ? prev : current,
      )
    }
    return null
  }, [bids])

  const auctionEndDate = useMemo(() => {
    if (!post) {
      return
    }

    const now = new Date()
    const targetDate = new Date(post.auction_end_date)
    return Math.floor((targetDate.getTime() - now.getTime()) / 1000)
  }, [post])

  if (isLoadingBids || isLoadingPost) {
    return <Container>
      <VStack className="flex-1 items-center justify-center">
        <ActivityIndicator size="large" color="#0000ff" />
      </VStack>
    </Container>
  }

  return (
    <Container>
      <ScrollView>
        <Spacer size={8} />
        <HStack className="px-6">
          <TouchableOpacity onPress={() => router.back()}>
            <HStack className="items-center" space="sm">
              <Icon as={ChevronLeftIcon} className="w-6 h-6" />
              <Text className="text-xl font-montserrat-semibold text-black">
                NEO VISION AUCTION
              </Text>
            </HStack>
          </TouchableOpacity>
        </HStack>
        <VStack className="flex-1 items-center px-6 py-4" space="xl">
          <Box className="h-[350] w-full bg-gray-400 rounded-lg">
            <Image
              source={{
                uri: 'https://picsum.photos/1024',
              }}
              className="h-full w-full rounded-lg"
            />
          </Box>
          <HStack space="md" className="w-full items-center">
            <Likes likes={0} />
            <Rating rate={4} />
            <Comments comments={1} />
          </HStack>
          <AvatarCard  user={post?.users}/>
          <HStack className="items-end justify-between w-full">
            <VStack>
              <Text className="font-montserrat-bold text-xl">
                {post?.title}
              </Text>
              <Text className="font-montserrat-regular text-xs"></Text>
            </VStack>
            <TouchableOpacity>
              <Text className="font-montserrat-bold text-xs">More info</Text>
            </TouchableOpacity>
          </HStack>
          <HStack className="items-center justify-between w-full">
            <VStack>
              {highestBid ? (
                <Fragment>
                  <Text className="font-montserrat-bold text-xl">
                    {formatCurrency(highestBid.price)}
                  </Text>
                  <Text className="text-sm text-gray-500">Current Bid</Text>
                </Fragment>
              ) : (
                <Text className="text-xl text-gray-500">No Bids Yet</Text>
              )}
            </VStack>
            <VStack className="items-end">}
              {auctionEndDate && (
                <CountdownTimer initialTime={auctionEndDate} />
              )}
              <Text className="text-sm text-gray-500">Auction Ends</Text>
            </VStack>
          </HStack>
          <VStack space="md">
            {bids &&
              bids.map((_, index) => (
                <HStack
                  key={index}
                  className="w-full items-center justify-between"
                >
                  <HStack space="lg">
                    <Avatar size="md">
                      <AvatarFallbackText>
                        {_.user.displayName}
                      </AvatarFallbackText>
                      <AvatarImage source={{ uri: _.user.avatar_url }} />
                    </Avatar>
                    <VStack space="xs">
                      <Text className="font-montserrat-bold">
                        {_.user.displayName}
                      </Text>
                      <Text className="text-xs text-gray-500">
                        {_.created_at}
                      </Text>
                    </VStack>
                  </HStack>
                  <Text className="text-xl font-montserrat-bold text-black">
                    {formatCurrency(_.price)}
                  </Text>
                </HStack>
              ))}
          </VStack>
        </VStack>
        <Divider />
        <HStack className="px-6 py-4 justify-between items-center w-full">
          {highestBid && (
            <VStack className="w-1/3">
              <Text className="text-sm text-gray-500">Highest Bid</Text>
              <Text className="font-montserrat-bold text-lg">
                {formatCurrency(highestBid.price)}
              </Text>
            </VStack>
          )}
          <HStack
            space="sm"
            className="justify-end w-2/3"
            style={{
              ...(!highestBid ? { width: '100%' } : {}),
              // Other styles here...
            }}
          >
            <Input
              size="md"
              className="w-1/2"
              style={{
                ...(!highestBid ? { width: '66.667%' } : {}),
              }}
            >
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
  )
}
