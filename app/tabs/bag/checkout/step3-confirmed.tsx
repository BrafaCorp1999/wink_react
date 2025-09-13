import React from "react";
import { SafeAreaView, View, Text, TouchableOpacity } from "react-native";
import { useRouter } from "expo-router";

export default function Step3Confirmed(){
  const router = useRouter();
  return (
    <SafeAreaView style={{ flex:1, backgroundColor:"#F8836F", alignItems:"center", justifyContent:"center" }}>
      <Text style={{ color:"#fff", fontSize:26, fontWeight:"900", marginBottom:8 }}>¡Pedido Confirmada!</Text>
      <Text style={{ color:"#fff", opacity:0.9, textAlign:"center", marginBottom:16 }}>
        Tu pedido se realizó correctamente!{"\n"}Entrega en Jueves, 4:00 PM
      </Text>
      <Image
        source={require("../../../../assets/wink2.png")} // ajusta ruta
        style={{ width: 100, height: 100, resizeMode: "contain", marginBottom: 20 }}
      />
      <TouchableOpacity onPress={()=>router.push("/tabs/bag/checkout/step3-track")}>
        <Text style={{ color:"#fff", fontWeight:"800", textDecorationLine:"underline" }}>Rastrear mi pedido</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
}
