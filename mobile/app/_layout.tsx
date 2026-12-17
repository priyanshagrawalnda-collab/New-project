import { Stack } from "expo-router";
import { useFonts as useDMSans, DMSans_400Regular, DMSans_500Medium, DMSans_600SemiBold, DMSans_700Bold } from "@expo-google-fonts/dm-sans";
import { useFonts as useManrope, Manrope_500Medium, Manrope_600SemiBold, Manrope_700Bold, Manrope_800ExtraBold } from "@expo-google-fonts/manrope";
import { ActivityIndicator, View } from "react-native";
import { COLORS } from "../lib/theme";

export default function RootLayout() {
  const [dmLoaded] = useDMSans({ DMSans_400Regular, DMSans_500Medium, DMSans_600SemiBold, DMSans_700Bold });
  const [manropeLoaded] = useManrope({ Manrope_500Medium, Manrope_600SemiBold, Manrope_700Bold, Manrope_800ExtraBold });
  if (!dmLoaded || !manropeLoaded) return <View style={{ flex: 1, alignItems: "center", justifyContent: "center", backgroundColor: COLORS.ivory }}><ActivityIndicator color={COLORS.gold} /></View>;
  return <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: COLORS.ivory } }} />;
}
