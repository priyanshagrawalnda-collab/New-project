import { ScrollView, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { Brand } from "../../components/Brand";
import { Eyebrow, SectionTitle, Surface } from "../../components/UI";
import { COLORS } from "../../lib/theme";
const items = [
  { icon: "school-outline" as const, tag: "EDUCATION", title: "International education", body: "Explore study destinations, admissions pathways and the practical steps involved in planning an international education journey." },
  { icon: "medkit-outline" as const, tag: "CAREER GUIDANCE", title: "UK NHS career guidance", body: "Understand NHS support roles, recruitment processes, application preparation and career development." },
  { icon: "map-outline" as const, tag: "PRACTICAL RESOURCES", title: "Global opportunities", body: "Access practical information and resources for exploring opportunities and life abroad." },
  { icon: "people-outline" as const, tag: "PERSONAL SUPPORT", title: "Consultation", body: "Share your goals and request a conversation about the next steps that may suit your circumstances." },
];
export default function ServicesScreen() {
 return <SafeAreaView style={{ flex: 1, backgroundColor: COLORS.ivory }} edges={["top"]}><ScrollView contentContainerStyle={{ padding: 20, paddingBottom: 30 }}><Brand /><View style={{ marginTop: 30 }}><Eyebrow>GO GLOBAL SERVICES</Eyebrow><SectionTitle title="Explore your opportunities" subtitle="Guidance and resources to help you plan your next chapter." /></View>
 {items.map((item) => <Surface key={item.title} style={{ marginBottom: 13 }}><View style={{ flexDirection: "row", gap: 13 }}><View style={{ width: 44, height: 44, borderRadius: 14, backgroundColor: "#f6f0e3", alignItems: "center", justifyContent: "center" }}><Ionicons name={item.icon} size={22} color="#9b7945" /></View><View style={{ flex: 1 }}><Text style={{ color: "#987744", fontFamily: "DMSans_700Bold", fontSize: 9, letterSpacing: 1.5, marginBottom: 5 }}>{item.tag}</Text><Text style={{ color: COLORS.ink, fontFamily: "Manrope_700Bold", fontSize: 17, marginBottom: 6 }}>{item.title}</Text><Text style={{ color: COLORS.muted, fontFamily: "DMSans_400Regular", fontSize: 12, lineHeight: 19 }}>{item.body}</Text></View></View></Surface>)}
 <Text style={{ color: COLORS.muted, fontFamily: "DMSans_400Regular", fontSize: 10, lineHeight: 16, marginTop: 6 }}>Service availability and eligibility depend on individual circumstances. No admissions, employment or visa outcome is guaranteed.</Text>
 </ScrollView></SafeAreaView>;
}
