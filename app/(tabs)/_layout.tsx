import { HomeTabIcon, SearchTabIcon } from "@/components/ui/custom";
import AddTabIcon from "@/components/ui/custom/icons/AddTabIcon";
import { VStack } from "@/components/ui/vstack";
import { Colors } from "@/etc/theme/colors";
import { Ionicons } from "@expo/vector-icons";
import { Tabs } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export default function TabLayout() {
  const insets = useSafeAreaInsets();
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: Colors.gold,
        tabBarShowLabel: false,
        tabBarStyle: {
          backgroundColor: "black",
          justifyContent: "center",
          position: "absolute",
          width: "85%",
          marginHorizontal: "7.25%",
          paddingTop: 20,
          borderRadius: 50,
          borderWidth: 0,
          borderTopWidth: 0,
          shadowColor: "transparent",
          marginBottom: insets.bottom + 10,
        },
      }}
    >
      <Tabs.Screen
        name="home"
        options={{
          tabBarIcon: ({ color }) => (
            <HomeTabIcon fillColor={color} width={30} height={30} />
          ),
        }}
      />
      <Tabs.Screen
        name="search"
        options={{
          tabBarIcon: ({ color }) => (
            <SearchTabIcon fillColor={color} width={30} height={30} />
          ),
        }}
      />
      <Tabs.Screen
        name="add-new"
        options={{
          tabBarIcon: ({ color }) => (
            <AddTabIcon fillColor={color} width={30} height={30} />
          ),
        }}
      />
      <Tabs.Screen
        name="notifications"
        options={{
          tabBarIcon: ({ color }) => (
            <Ionicons name="notifications" size={30} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="messages"
        options={{
          tabBarIcon: ({ color }) => (
            <Ionicons name="chatbubbles" size={30} color={color} />
          ),
        }}
      />
    </Tabs>
  );
}
