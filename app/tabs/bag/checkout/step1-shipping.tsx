import React, { useState } from "react";
import { SafeAreaView, View, Text, StyleSheet, TouchableOpacity, ScrollView } from "react-native";
import { useRouter } from "expo-router";
import Stepper from "./Stepper";

export default function Step1Shipping() {
  const router = useRouter();
  const [opt, setOpt] = useState<"home"|"store">("home");

  return (
    <SafeAreaView style={{ flex:1, backgroundColor:"#fff" }}>
      <AppBar onBack={() => router.back()} />
      <Stepper step={1} />

      <ScrollView contentContainerStyle={{ paddingBottom: 24 }}>
        <Text style={styles.title}>SELECT SHIPPING</Text>

        <TouchableOpacity style={styles.row} onPress={() => setOpt("home")}>
          <Radio selected={opt==="home"} />
          <View style={{ marginLeft: 10 }}>
            <Text style={styles.rowTitle}>Envío a mi dirección</Text>
            <Text style={styles.rowSub}>Casa / oficina</Text>
          </View>
        </TouchableOpacity>

        <TouchableOpacity style={styles.row} onPress={() => setOpt("store")}>
          <Radio selected={opt==="store"} />
          <View style={{ marginLeft: 10 }}>
            <Text style={styles.rowTitle}>Recoger en tienda</Text>
            <Text style={styles.rowSub}>Disponible en 24–48h</Text>
          </View>
        </TouchableOpacity>

        <View style={{ paddingHorizontal:16, marginTop: 20 }}>
          <TouchableOpacity
            style={styles.primary}
            onPress={() => router.push("/tabs/bag/checkout/step1-address")}
          >
            <Text style={styles.primaryText}>Continuar</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

function Radio({ selected }: { selected:boolean }) {
  return (
    <View style={{ width:20, height:20, borderRadius:10, borderWidth:2, borderColor:"#999", alignItems:"center", justifyContent:"center" }}>
      {selected && <View style={{ width:10, height:10, borderRadius:5, backgroundColor:"#F8836F" }} />}
    </View>
  );
}

function AppBar({ title="Orden", onBack }: { title?:string; onBack:()=>void }) {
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
  title:{ textAlign:"center", marginTop:12, color:"#222", fontWeight:"700" },
  row:{ flexDirection:"row", alignItems:"center", paddingHorizontal:16, paddingVertical:16, borderTopWidth:1, borderTopColor:"#eee" },
  rowTitle:{ fontWeight:"700", color:"#222" },
  rowSub:{ color:"#9B9B9B", marginTop:2 },
  primary:{ backgroundColor:"#F8836F", paddingVertical:14, borderRadius:10, alignItems:"center" },
  primaryText:{ color:"#fff", fontWeight:"800" },
});
