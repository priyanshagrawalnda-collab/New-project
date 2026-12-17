import { Tabs } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { COLORS } from "../../lib/theme";
export default function TabLayout() {
  return <Tabs screenOptions={{ headerShown: false, tabBarActiveTintColor: COLORS.navy, tabBarInactiveTintColor: "#8a93a1", tabBarStyle: { backgroundColor: COLORS.white, borderTopColor: COLORS.line, height: 64, paddingTop: 7, paddingBottom: 7 }, tabBarLabelStyle: { fontSize: 10, fontFamily: "DMSans_600SemiBold" } }}>
    <Tabs.Screen name="index" options={{ title: "Home", tabBarIcon: ({ color, size }) => <Ionicons name="home-outline" color={color} size={size} /> }} />
    <Tabs.Screen name="services" options={{ title: "Explore", tabBarIcon: ({ color, size }) => <Ionicons name="compass-outline" color={color} size={size} /> }} />
    <Tabs.Screen name="enquiry" options={{ title: "Enquire", tabBarIcon: ({ color, size }) => <Ionicons name="chatbubble-ellipses-outline" color={color} size={size} /> }} />
    <Tabs.Screen name="website" options={{ title: "Website", tabBarIcon: ({ color, size }) => <Ionicons name="globe-outline" color={color} size={size} /> }} />
  </Tabs>;
}
