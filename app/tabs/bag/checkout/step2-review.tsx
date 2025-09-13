import React from "react";
import { SafeAreaView, View, Text, StyleSheet, Image, TouchableOpacity, ScrollView } from "react-native";
import { useRouter } from "expo-router";
import Stepper from "./Stepper";

const ITEMS = [
  { id:"1", img: require("../../../../assets/images/products/product2.png"), brand:"Donatello", name:"Cream elegant", price:"€ 38.90", old:"€ 42.00", size:"L", qty:1 },
  { id:"2", img: require("../../../../assets/images/products/product3.png"), brand:"The_Are", name:"Cream elegant", price:"€ 38.90", old:"€ 42.00", size:"M", qty:1 },
  { id:"3", img: require("../../../../assets/images/products/product4.png"), brand:"Donatello", name:"Bag",            price:"€ 38.90", old:"€ 42.00", size:"1", qty:1 },
];

export default function Step2Review(){
  const router = useRouter();
  return (
    <SafeAreaView style={{ flex:1, backgroundColor:"#fff" }}>
      <AppBar onBack={() => router.back()} />
      <Stepper step={2} />
      <ScrollView contentContainerStyle={{ padding:16, paddingBottom: 24 }}>
        <Text style={{ textAlign:"center", fontWeight:"800", marginBottom:10 }}>ORDER CHECK</Text>

        {ITEMS.map(it=>(
          <View key={it.id} style={styles.row}>
            <Image source={it.img} style={{ width:50, height:50, borderRadius:6, backgroundColor:"#EEE", marginRight:10 }}/>
            <View style={{ flex:1 }}>
              <Text style={{ fontWeight:"700", color:"#222" }}>{it.brand}</Text>
              <Text style={{ color:"#888" }}>{it.name}</Text>
              <Text style={{ color:"#888", marginTop:2 }}>Tamaño Cantidad</Text>
              <Text style={{ color:"#222", fontWeight:"700" }}>{it.size}   {it.qty}</Text>
            </View>
            <View style={{ alignItems:"flex-end" }}>
              <Text style={{ color:"#F8836F", fontWeight:"800" }}>{it.price}</Text>
              <Text style={{ color:"#9B9B9B", textDecorationLine:"line-through" }}>{it.old}</Text>
            </View>
          </View>
        ))}

        <View style={{ borderTopWidth:1, borderTopColor:"#eee", marginTop:8, paddingTop:8 }}>
          <Row label={`Sub total  (${ITEMS.length} productos)`} value="€ 97.8" />
          <Row label="Envío" value="Gratis" />
        </View>
        <Row label="Total" value="€ 97.8" bold />

        <View style={{ flexDirection:"row", gap:10, marginTop:12 }}>
          <TouchableOpacity style={[styles.btn, { backgroundColor:"#F7D9D3" }]} onPress={()=>router.replace("/tabs/bag")}>
            <Text style={{ color:"#B65C52", fontWeight:"700" }}>Continuar Comprando</Text>
          </TouchableOpacity>
          <TouchableOpacity style={[styles.btn, { backgroundColor:"#F8836F" }]} onPress={()=>router.push("/tabs/bag/checkout/step3-confirmed")}>
            <Text style={{ color:"#fff", fontWeight:"800" }}>Ir a la orden de compra</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

function Row({ label, value, bold }: any){
  return (
    <View style={{ flexDirection:"row", justifyContent:"space-between", paddingVertical:6 }}>
      <Text style={{ color:"#777", fontWeight: bold ? "800" : "400" }}>{label}</Text>
      <Text style={{ color:"#222", fontWeight: bold ? "800" : "700" }}>{value}</Text>
    </View>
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
  row:{ flexDirection:"row", alignItems:"center", paddingVertical:10, borderBottomWidth:1, borderBottomColor:"#EEE" },
  btn:{ flex:1, alignItems:"center", paddingVertical:14, borderRadius:10 },
});
