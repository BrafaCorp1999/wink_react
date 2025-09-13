import React from "react";
import { SafeAreaView, View, Text, StyleSheet, TextInput, TouchableOpacity, ScrollView } from "react-native";
import MapView, { Marker, PROVIDER_GOOGLE } from "react-native-maps";
import { useRouter } from "expo-router";
import Stepper from "./Stepper";

export default function Step1Map() {
  const router = useRouter();
  const latitude = 40.45, longitude = -3.72;

  return (
    <SafeAreaView style={{ flex:1, backgroundColor:"#fff" }}>
      <AppBar onBack={() => router.back()} />
      <Stepper step={1} />
<ScrollView contentContainerStyle={{ padding:16, paddingBottom:94 }}>
      <View style={{ paddingHorizontal:16, marginVertical:8 }}>
        <View style={{ height:36, backgroundColor:"#F2F2F2", borderRadius:6, paddingHorizontal:10, justifyContent:"center" }}>
          <TextInput placeholder="Ingresa tu código postal" placeholderTextColor="#A0A0A0" />
        </View>
      </View>

      <MapView
        provider={PROVIDER_GOOGLE}
        style={{ flex:1 }}
        initialRegion={{ latitude, longitude, latitudeDelta: 0.08, longitudeDelta: 0.08 }}
      >
        <Marker coordinate={{ latitude, longitude }}>
          <View style={styles.pin}><Text style={{ color:"#fff", fontWeight:"800" }}>★</Text></View>
        </Marker>
      </MapView>

      <View style={{ padding: 16 }}>
        <TouchableOpacity style={styles.primary} onPress={() => router.push("/tabs/bag/checkout/step1-summary")}>
          <Text style={styles.primaryText}>Confirmar</Text>
        </TouchableOpacity>
      </View>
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
  pin:{ width:34, height:34, borderRadius:17, backgroundColor:"#F8836F", alignItems:"center", justifyContent:"center", borderWidth:2, borderColor:"#fff" },
  primary:{ backgroundColor:"#F8836F", paddingVertical:14, borderRadius:10, alignItems:"center" },
  primaryText:{ color:"#fff", fontWeight:"800" },
});
