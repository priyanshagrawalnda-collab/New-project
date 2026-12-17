import { ScrollView, Text, View, Pressable } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { router } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { Brand } from "../../components/Brand";
import { Eyebrow, PrimaryButton, SectionTitle, Surface } from "../../components/UI";
import { COLORS } from "../../lib/theme";

export default function HomeScreen() {
  return <SafeAreaView style={{ flex: 1, backgroundColor: COLORS.ivory }} edges={["top"]}><ScrollView contentContainerStyle={{ padding: 20, paddingBottom: 30 }}>
    <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: 22 }}><Brand /><Pressable onPress={() => router.push("/website")} style={{ width: 40, height: 40, borderRadius: 20, backgroundColor: COLORS.white, borderWidth: 1, borderColor: COLORS.line, alignItems: "center", justifyContent: "center" }}><Ionicons name="globe-outline" size={19} color={COLORS.navy} /></Pressable></View>
    <View style={{ backgroundColor: COLORS.navy, borderRadius: 24, padding: 24, overflow: "hidden" }}>
      <Eyebrow>INTERNATIONAL EDUCATION & CAREER GUIDANCE</Eyebrow>
      <Text style={{ color: COLORS.white, fontFamily: "Manrope_800ExtraBold", fontSize: 33, lineHeight: 39, marginBottom: 13 }}>Your next chapter{ "\n" }starts <Text style={{ color: COLORS.gold2, fontFamily: "Georgia", fontStyle: "italic" }}>here.</Text></Text>
      <Text style={{ color: "#d3dbea", fontFamily: "DMSans_400Regular", fontSize: 14, lineHeight: 22, marginBottom: 22 }}>Practical guidance for international education, career growth and life abroad.</Text>
      <PrimaryButton title="Explore your opportunities  ↗" onPress={() => router.push("/services")} />
      <View style={{ position: "absolute", right: -58, top: 155, width: 190, height: 190, borderRadius: 100, borderWidth: 1, borderColor: "#e6b85c55" }} />
    </View>
    <View style={{ marginTop: 28 }}><SectionTitle title="Choose your pathway" subtitle="Explore guidance designed to help you take the next step with confidence." />
      <Surface style={{ marginBottom: 12 }}><View style={{ flexDirection: "row", alignItems: "center", gap: 13 }}><View style={{ width: 44, height: 44, borderRadius: 14, backgroundColor: "#f6f0e3", alignItems: "center", justifyContent: "center" }}><Ionicons name="school-outline" color="#9b7945" size={22} /></View><View style={{ flex: 1 }}><Text style={{ color: COLORS.ink, fontFamily: "Manrope_700Bold", fontSize: 16 }}>Study abroad</Text><Text style={{ color: COLORS.muted, fontFamily: "DMSans_400Regular", fontSize: 12, marginTop: 3 }}>Explore international education options.</Text></View><Ionicons name="chevron-forward" color={COLORS.gold} size={20} /></View></Surface>
      <Surface><View style={{ flexDirection: "row", alignItems: "center", gap: 13 }}><View style={{ width: 44, height: 44, borderRadius: 14, backgroundColor: "#f6f0e3", alignItems: "center", justifyContent: "center" }}><Ionicons name="briefcase-outline" color="#9b7945" size={22} /></View><View style={{ flex: 1 }}><Text style={{ color: COLORS.ink, fontFamily: "Manrope_700Bold", fontSize: 16 }}>UK NHS career guidance</Text><Text style={{ color: COLORS.muted, fontFamily: "DMSans_400Regular", fontSize: 12, marginTop: 3 }}>Understand roles and your next steps.</Text></View><Ionicons name="chevron-forward" color={COLORS.gold} size={20} /></View></Surface>
    </View>
    <View style={{ marginTop: 28, backgroundColor: "#f0ede5", borderRadius: 18, padding: 19 }}><Text style={{ color: COLORS.ink, fontFamily: "Manrope_700Bold", fontSize: 17 }}>Ready to take the next step?</Text><Text style={{ color: COLORS.muted, fontFamily: "DMSans_400Regular", fontSize: 13, lineHeight: 20, marginVertical: 8 }}>Tell us what you are working towards. We will help you understand the options.</Text><PrimaryButton title="Send an enquiry" onPress={() => router.push("/enquiry")} /></View>
    <Text style={{ color: "#8a93a1", fontFamily: "DMSans_400Regular", fontSize: 10, lineHeight: 16, marginTop: 20 }}>Independent guidance platform. Not affiliated with the NHS, universities or government bodies. General information only; not immigration or legal advice.</Text>
  </ScrollView></SafeAreaView>;
}
