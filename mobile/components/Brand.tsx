import { Text, View } from "react-native";
import { COLORS } from "../lib/theme";
export function Brand({ compact = false }: { compact?: boolean }) {
  return <View style={{ flexDirection: "row", alignItems: "center", gap: 10 }}>
    <View style={{ width: compact ? 34 : 42, height: compact ? 34 : 42, borderRadius: 12, backgroundColor: COLORS.navy, borderWidth: 1, borderColor: "#e6b85c88", alignItems: "center", justifyContent: "center" }}>
      <Text style={{ color: COLORS.gold2, fontFamily: "Georgia", fontSize: compact ? 21 : 26 }}>G</Text>
    </View>
    <View><Text style={{ color: COLORS.ink, fontFamily: "Manrope_800ExtraBold", fontSize: compact ? 13 : 15, letterSpacing: 1.5 }}>GO GLOBAL</Text><Text style={{ color: COLORS.muted, fontFamily: "DMSans_500Medium", fontSize: 9, letterSpacing: 1.1 }}>YOUR NEXT CHAPTER</Text></View>
  </View>;
}
