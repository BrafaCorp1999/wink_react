import React from "react";
import { SafeAreaView, View, Text, StyleSheet, TouchableOpacity, TextInput } from "react-native";
import MapView, { Marker, PROVIDER_GOOGLE } from "react-native-maps";
import { useLocalSearchParams, useRouter } from "expo-router";
import AsyncStorage from "@react-native-async-storage/async-storage";
import colors from "../../theme/colors";

const BRAND = "#F8836F";

export default function LocationMap() {
  const router = useRouter();
  const { id, name, lat, lng } = useLocalSearchParams<{ id: string; name: string; lat: string; lng: string }>();
  const latitude = Number(lat ?? 40.4168);
  const longitude = Number(lng ?? -3.7038);

  const initialRegion = {
    latitude,
    longitude,
    latitudeDelta: 0.08,
    longitudeDelta: 0.08,
  };

  const confirm = async () => {
    // Guarda ubicación
    const payload = { id, name, lat: latitude, lng: longitude, ts: Date.now() };
    try {
      await AsyncStorage.setItem("userLocation", JSON.stringify(payload));
    } catch {}
    // vuelve al Home
    router.replace("/tabs/home");
  };

  return (
    <SafeAreaView style={{ flex:1, backgroundColor: "#fff" }}>
      {/* AppBar flotante */}
      <View style={{ paddingHorizontal: 16, paddingTop: 8 }}>
        <View style={styles.appbar}>
          <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}><Text style={{fontSize:18}}>‹</Text></TouchableOpacity>
          <Text style={styles.appbarTitle}>Ubicación</Text>
          <View style={{ width: 40 }} />
        </View>
      </View>

      {/* “Ingresa tu código postal” (decorativo de momento) */}
      <View style={{ paddingHorizontal: 16, marginVertical: 8 }}>
        <View style={styles.searchBox}>
          <TextInput placeholder="Ingresa tu código postal" placeholderTextColor="#A0A0A0" style={{ flex:1, color: colors.winkBlack }} />
        </View>
      </View>

      {/* Mapa */}
      <MapView
        provider={PROVIDER_GOOGLE}
        style={{ flex:1 }}
        initialRegion={initialRegion}
      >
        <Marker coordinate={{ latitude, longitude }} title={String(name)}>
          {/* Pin simple con color de marca */}
          <View style={styles.pin}>
            <Text style={{ color:"#fff", fontWeight:"700" }}>★</Text>
          </View>
        </Marker>
      </MapView>

      {/* Confirmar */}
      <View style={{ padding: 16 }}>
        <TouchableOpacity style={styles.confirmBtn} onPress={confirm}>
          <Text style={{ color:"#fff", fontWeight:"800" }}>Confirmar</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  appbar: {
    height: 44, backgroundColor: "#fff", borderRadius: 22,
    flexDirection: "row", alignItems: "center", justifyContent: "space-between",
    paddingHorizontal: 8,
    shadowColor: "#000", shadowOpacity: 0.08, shadowRadius: 8, shadowOffset: { width:0, height:3 }, elevation: 4,
  },
  backBtn: { width: 40, height: 40, borderRadius: 20, alignItems: "center", justifyContent: "center" },
  appbarTitle: { fontWeight: "700", color: colors.winkBlack },

  searchBox: { height: 36, backgroundColor: "#F2F2F2", borderRadius: 6, paddingHorizontal: 10, justifyContent: "center" },

  pin: {
    width: 34, height: 34, borderRadius: 17, backgroundColor: BRAND,
    alignItems: "center", justifyContent: "center",
    borderWidth: 2, borderColor: "#fff",
  },

  confirmBtn: {
    backgroundColor: BRAND, paddingVertical: 14, borderRadius: 16, alignItems: "center",
  },
});
