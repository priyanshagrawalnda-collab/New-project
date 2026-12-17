import { useState } from "react";
import { Alert, KeyboardAvoidingView, Platform, ScrollView, Text, TextInput, View, ActivityIndicator } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Brand } from "../../components/Brand";
import { Eyebrow, PrimaryButton, SectionTitle, Surface } from "../../components/UI";
import { API_BASE_URL, COLORS } from "../../lib/theme";
const fieldStyle = { borderWidth: 1, borderColor: COLORS.line, borderRadius: 12, backgroundColor: "#fbfcff", paddingHorizontal: 14, paddingVertical: 13, color: COLORS.ink, fontFamily: "DMSans_400Regular", fontSize: 14 } as const;
export default function EnquiryScreen() {
 const [name,setName]=useState(""); const [email,setEmail]=useState(""); const [interest,setInterest]=useState("Study abroad"); const [country,setCountry]=useState(""); const [message,setMessage]=useState(""); const [busy,setBusy]=useState(false);
 const submit=async()=>{ if(!name.trim()||!email.trim()||!interest.trim()||!message.trim()){Alert.alert("Complete the form","Please add your name, email, area of interest and message.");return;} setBusy(true); try { const response=await fetch(API_BASE_URL+"/api/enquiries",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({name,email,interest,country,message})}); const data=await response.json().catch(()=>({})); if(!response.ok) throw new Error(data.error||"Your enquiry could not be sent. Please try again."); setName("");setEmail("");setInterest("Study abroad");setCountry("");setMessage("");Alert.alert("Enquiry received","Thank you for contacting GO GLOBAL. We have received your enquiry."); } catch(e) { Alert.alert("Unable to send",e instanceof Error?e.message:"Please try again later."); } finally {setBusy(false);} };
 return <SafeAreaView style={{ flex: 1, backgroundColor: COLORS.ivory }} edges={["top"]}><KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS==="ios"?"padding":undefined}><ScrollView contentContainerStyle={{ padding: 20, paddingBottom: 32, gap: 13 }}><Brand /><View style={{ marginTop: 18 }}><Eyebrow>LET'S START A CONVERSATION</Eyebrow><SectionTitle title="Tell us about your plans" subtitle="Share a little about what you are looking for and the GO GLOBAL team will get back to you." /></View><Surface style={{ gap: 11 }}>
 <Text style={label}>Full name *</Text><TextInput value={name} onChangeText={setName} placeholder="Your name" placeholderTextColor="#9aa4b2" style={fieldStyle} />
 <Text style={label}>Email address *</Text><TextInput value={email} onChangeText={setEmail} placeholder="you@example.com" placeholderTextColor="#9aa4b2" keyboardType="email-address" autoCapitalize="none" style={fieldStyle} />
 <Text style={label}>Area of interest *</Text><View style={{ flexDirection:"row", flexWrap:"wrap", gap:8 }}>{["Study abroad","UK NHS career guidance","Other"].map(v=><Text key={v} onPress={()=>setInterest(v)} style={{ overflow:"hidden", borderRadius:20, paddingHorizontal:12, paddingVertical:9, backgroundColor:interest===v?COLORS.navy:"#f2f4f8", color:interest===v?COLORS.white:COLORS.ink, fontFamily:"DMSans_600SemiBold", fontSize:11 }}>{v}</Text>)}</View>
 <Text style={label}>Preferred country (optional)</Text><TextInput value={country} onChangeText={setCountry} placeholder="e.g. United Kingdom" placeholderTextColor="#9aa4b2" style={fieldStyle} />
 <Text style={label}>How can we help? *</Text><TextInput value={message} onChangeText={setMessage} placeholder="Tell us briefly about your goals..." placeholderTextColor="#9aa4b2" multiline textAlignVertical="top" style={[fieldStyle,{minHeight:115}]} />
 <PrimaryButton title={busy?"Sending your enquiry…":"Submit enquiry  ↗"} onPress={submit} />
 {busy?<ActivityIndicator color={COLORS.navy}/>:null}
 </Surface><Text style={{ color: COLORS.muted, fontFamily:"DMSans_400Regular", fontSize:10, lineHeight:16 }}>By submitting, you agree that GO GLOBAL may contact you about this enquiry. Do not include passwords or sensitive personal information.</Text></ScrollView></KeyboardAvoidingView></SafeAreaView>;
}
const label={color:COLORS.ink,fontFamily:"DMSans_700Bold" as const,fontSize:12};
