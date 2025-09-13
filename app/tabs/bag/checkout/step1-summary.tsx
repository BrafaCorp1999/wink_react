import React from "react";
import { SafeAreaView, View, Text, StyleSheet, TouchableOpacity, ScrollView } from "react-native";
import { useRouter } from "expo-router";
import Stepper from "./Stepper";

export default function Step1Summary() {
  const router = useRouter();
  return (
    <SafeAreaView style={{ flex:1, backgroundColor:"#fff" }}>
      <AppBar onBack={() => router.back()} />
      <Stepper step={1} />
      <ScrollView contentContainerStyle={{ padding:16, paddingBottom:24 }}>
        <View style={{ flexDirection:"row", justifyContent:"space-between" }}>
          <Text style={{ fontWeight:"800", color:"#222" }}>Dirección de envío</Text>
          <Text style={{ color:"#F8836F" }} onPress={() => router.push("/tabs/bag/checkout/step1-address")}>Cambiar</Text>
        </View>

        <View style={{ marginTop:8 }}>
          <Text style={styles.bullet}>• Calle Gran Vía, 28, 6ºB, 28013 Madrid, España</Text>
          <Text style={styles.bullet}>• Código Postal: 28013</Text>
          <Text style={styles.bullet}>• Ciudad: Madrid</Text>
          <Text style={styles.bullet}>• Provincia: Comunidad de Madrid</Text>
          <Text style={styles.bullet}>• País: España</Text>
        </View>

        <View style={{ marginTop:16 }}>
          <Text style={{ fontWeight:"800", color:"#222" }}>Envío Express</Text>
          <Text style={{ color:"#777", marginTop:4 }}>1–2 días hábiles</Text>
        </View>

        <TouchableOpacity style={styles.primary} onPress={() => router.push("/tabs/bag/checkout/step2-payment")}>
          <Text style={styles.primaryText}>PROCEDER A PAGAR</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

function AppBar({ title="Orden", onBack }: { title?:string; onBack:()=>void }) { /* igual que antes */ 
  return (
    <View style={{ paddingHorizontal: 16, paddingTop: 8 }}>
      <View style={{
        height: 44, backgroundColor:"#fff", borderRadius: 22,
        flexDirection:"row", alignItems:"center", justifyContent:"space-between",
        paddingHorizontal:8, shadowColor:"#000", shadowOpacity:0.08, shadowRadius:8, shadowOffset:{width:0,height:3}, elevation:4
      }}>
        <Text onPress={onBack} style={{ width:40, textAlign:"center", fontSize:18 }}>‹</Text>
        <Text style={{ fontWeight:"700", color:"#222" }}>{title}</Text>
        <View style={{ width:40 }} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  bullet:{ color:"#444", marginTop:4 },
  primary:{ backgroundColor:"#F8836F", paddingVertical:14, borderRadius:10, alignItems:"center", marginTop:24 },
  primaryText:{ color:"#fff", fontWeight:"800" },
});
