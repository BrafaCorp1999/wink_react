import React from "react";
import { SafeAreaView, View, Text, StyleSheet, TouchableOpacity, Image } from "react-native";
import { useRouter } from "expo-router";

export default function Step3Track(){
  const router = useRouter();
  return (
    <SafeAreaView style={{ flex:1, backgroundColor:"#fff" }}>
      <View style={{ paddingHorizontal:16, paddingTop:8 }}>
        <View style={styles.appbar}>
          <Text onPress={()=>router.back()} style={{ width:40, textAlign:"center", fontSize:18 }}>‹</Text>
          <Text style={{ fontWeight:"700", color:"#222" }}>Order</Text>
          <View style={{ width:40 }} />
        </View>
      </View>

      <View style={{ padding:16 }}>
        <Text style={{ fontWeight:"800", fontSize:18, color:"#222", marginBottom:8 }}>Dirección De Entrega</Text>
        <Text style={styles.addressChip}>Calle De Alcalá, 123, 28009 Madrid, España</Text>

        <View style={styles.card}>
          <Image source={require("assets/images/banners/banner1.png")} style={{ width:"100%", height:120, borderRadius:8 }} />
          <View style={{ flexDirection:"row", justifyContent:"space-between", alignItems:"flex-end", marginTop:12 }}>
            <View>
              <Text style={{ color:"#999" }}>Tiempo de entrega</Text>
              <Text style={{ fontWeight:"800", color:"#E26959" }}>25 mins</Text>
            </View>
            <View>
              <Text style={{ color:"#9B9B9B" }}>• Tu pedido ha sido aceptado   2 min</Text>
              <Text style={{ color:"#9B9B9B" }}>• Tu pedido está en camino     5 min</Text>
              <Text style={{ color:"#9B9B9B" }}>• Tu pedido ha llegado</Text>
            </View>
          </View>
          <TouchableOpacity style={styles.trackBtn} onPress={()=>router.replace("/tabs/home")}>
            <Text style={{ color:"#fff", fontWeight:"800" }}>Rastrear Pedido</Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
    appbar:{
      height:44, backgroundColor:"#fff", borderRadius:22,
      flexDirection:"row", alignItems:"center", justifyContent:"space-between",
      paddingHorizontal:8,
      shadowColor:"#000", shadowOpacity:0.08, shadowRadius:8,
      shadowOffset:{width:0,height:3}, elevation:4
    },
    addressChip:{
      backgroundColor:"#F8836F", color:"#fff",
      paddingHorizontal:12, paddingVertical:8, borderRadius:10,
      alignSelf:"flex-start"
    },
    card:{
      marginTop:12, backgroundColor:"#fff", borderRadius:12, padding:12,
      shadowColor:"#000", shadowOpacity:0.06, shadowRadius:10,
      shadowOffset:{width:0,height:4}, elevation:3
    },
    trackBtn:{
      marginTop:12, backgroundColor:"#F8836F", borderRadius:10,
      alignItems:"center", paddingVertical:12
    },
  });
  