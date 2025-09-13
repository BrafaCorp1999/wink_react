import React, { useState } from "react";
import { SafeAreaView, View, Text, StyleSheet, TextInput, TouchableOpacity, ScrollView } from "react-native";
import { useRouter } from "expo-router";
import Stepper from "./Stepper";

export default function Step2Card(){
  const router = useRouter();
  const [open,setOpen] = useState(true);

  return (
    <SafeAreaView style={{ flex:1, backgroundColor:"#fff" }}>
      <AppBar onBack={() => router.back()} />
      <Stepper step={2} />
      <ScrollView contentContainerStyle={{ paddingBottom: 24 }}>
        <TouchableOpacity style={styles.header} onPress={()=>setOpen(!open)}>
          <Text style={{ fontWeight:"800", color:"#222" }}>Crédito / Débito</Text>
          <Text>{open ? "▾" : "▸"}</Text>
        </TouchableOpacity>

        {open && (
          <View style={styles.panel}>
            <View style={styles.banner}><Text style={{ color:"#fff", fontWeight:"700" }}>Sitio seguro con SSL de 128 bits</Text></View>
            <TextInput placeholder="Número en la tarjeta" placeholderTextColor="#A0A0A0" style={styles.input} keyboardType="number-pad"/>
            <TextInput placeholder="Nombre en la tarjeta"  placeholderTextColor="#A0A0A0" style={styles.input}/>
            <View style={{ flexDirection:"row", gap:10 }}>
              <TextInput placeholder="Exp MM/YY" placeholderTextColor="#A0A0A0" style={[styles.input,{ flex:1 }]} keyboardType="numbers-and-punctuation"/>
              <TextInput placeholder="CVV" placeholderTextColor="#A0A0A0" style={[styles.input,{ flex:1 }]} keyboardType="number-pad"/>
            </View>
            <TouchableOpacity style={styles.primary} onPress={()=>router.push("/tabs/bag/checkout/step2-review")}>
              <Text style={styles.primaryText}>ORDER CHECK</Text>
            </TouchableOpacity>
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

function AppBar({ title="Orden", onBack }: { title?:string; onBack:()=>void }) { /* igual */ 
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
  header:{ paddingHorizontal:16, paddingVertical:16, borderTopWidth:1, borderTopColor:"#eee", flexDirection:"row", justifyContent:"space-between", alignItems:"center" },
  panel:{ paddingHorizontal:16, paddingTop:8 },
  banner:{ backgroundColor:"#F8836F", borderRadius:6, padding:8, alignItems:"center", marginBottom:10 },
  input:{ height:44, borderBottomWidth:1, borderBottomColor:"#DDD", marginBottom:14, color:"#222" },
  primary:{ backgroundColor:"#F8836F", paddingVertical:14, borderRadius:10, alignItems:"center", marginTop:8 },
  primaryText:{ color:"#fff", fontWeight:"800" },
});
