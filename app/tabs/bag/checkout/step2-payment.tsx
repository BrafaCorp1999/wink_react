import React from "react";
import { SafeAreaView, View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { useRouter } from "expo-router";
import Stepper from "./Stepper";

export default function Step2Payment(){
  const router = useRouter();
  const Row = ({ title, sub, onPress }: any) => (
    <TouchableOpacity onPress={onPress} style={styles.row}>
      <Text style={{ fontWeight:"700", color:"#222" }}>{title}</Text>
      {sub && <Text style={{ color:"#9B9B9B", marginTop:4 }}>{sub}</Text>}
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={{ flex:1, backgroundColor:"#fff" }}>
      <AppBar onBack={() => router.back()} />
      <Stepper step={2} />
      <Text style={styles.title}>Elige la forma de pago</Text>

      <Row title="Crédito / Débito" sub="Visa, Master Card" onPress={()=>router.push("/tabs/bag/checkout/step2-card")} />
      <Row title="Vía transferencia bancaria" onPress={()=>router.push("/tabs/bag/checkout/step2-review")} />
      <Row title="Pagar contra entrega" onPress={()=>router.push("/tabs/bag/checkout/step2-review")} />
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
  title:{ textAlign:"center", marginTop:14, marginBottom:6, color:"#222", fontWeight:"700" },
  row:{ paddingHorizontal:16, paddingVertical:16, borderTopWidth:1, borderTopColor:"#eee" },
});
