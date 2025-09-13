import React, { useState } from "react";
import { SafeAreaView, View, Text, StyleSheet, TouchableOpacity, ScrollView, TextInput } from "react-native";
import { useRouter } from "expo-router";
import colors from "../../theme/colors";

type City = { id: string; name: string; lat: number; lng: number; disabled?: boolean };

const CITIES: City[] = [
  { id: "madrid",     name: "Madrid",     lat: 40.4168, lng: -3.7038 },
  { id: "barcelona",  name: "Barcelona",  lat: 41.3874, lng: 2.1686 },
  { id: "valencia",   name: "Valencia",   lat: 39.4699, lng: -0.3763 },
  { id: "sevilla",    name: "Sevilla",    lat: 37.3891, lng: -5.9845 },
  { id: "zaragoza",   name: "Zaragoza",   lat: 41.6488, lng: -0.8891 },
  { id: "malaga",     name: "Málaga",     lat: 36.7213, lng: -4.4214 },
  { id: "bilbao",     name: "Bilbao",     lat: 43.2630, lng: -2.9350 },
  { id: "murcia",     name: "Murcia",     lat: 37.9922, lng: -1.1307 },
  { id: "palma",      name: "Palma",      lat: 39.5696, lng: 2.6502 },
  { id: "laspalmas",  name: "Las Palmas de Gran Canaria", lat: 28.1235, lng: -15.4363 },
  { id: "alicante",   name: "Alicante",   lat: 38.3452, lng: -0.4810 },
  { id: "valladolid", name: "Valladolid", lat: 41.6523, lng: -4.7245 },
  { id: "cordoba",    name: "Córdoba",    lat: 37.8882, lng: -4.7794 },
  { id: "sanseb",     name: "San Sebastián", lat: 43.3183, lng: -1.9812 },
  { id: "granada",    name: "Granada",    lat: 37.1773, lng: -3.5986 },
  { id: "gijon",      name: "Gijón",      lat: 43.5322, lng: -5.6611 },
  { id: "acoruna",    name: "A Coruña",   lat: 43.3623, lng: -8.4115, disabled: true },
  { id: "santander",  name: "Santander",  lat: 43.4623, lng: -3.8099 },
];

export default function LocationList() {
  const router = useRouter();
  const [selected, setSelected] = useState<string>("madrid");

  return (
    <SafeAreaView style={{ flex:1, backgroundColor:"#fff" }}>
      {/* AppBar flotante */}
      <View style={{ paddingHorizontal: 16, paddingTop: 8 }}>
        <View style={styles.appbar}>
          <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}><Text style={{fontSize:18}}>‹</Text></TouchableOpacity>
          <Text style={styles.appbarTitle}>Ubicación</Text>
          <View style={{ width: 40 }} />
        </View>
      </View>

      {/* Buscador (decorativo) */}
      <View style={{ paddingHorizontal: 16, marginTop: 8 }}>
        <View style={styles.searchBox}>
          <TextInput placeholder="Buscar ubicación" placeholderTextColor="#A0A0A0" style={{ flex:1, color: colors.winkBlack }} />
        </View>
      </View>

      <ScrollView contentContainerStyle={{ paddingHorizontal: 16, paddingVertical: 8, paddingBottom: 24 }}>
        {CITIES.map((c) => {
          const isSel = selected === c.id;
          return (
            <TouchableOpacity
              key={c.id}
              disabled={c.disabled}
              onPress={() => {
                setSelected(c.id);
                router.push({
                  pathname: "/location/map",
                  params: {
                    id: c.id,
                    name: c.name,
                    lat: String(c.lat),
                    lng: String(c.lng),
                  },
                });
              }}
              style={styles.row}
            >
              <View style={[styles.radioOuter, c.disabled && { borderColor: "#ddd" }]}>
                {isSel && <View style={styles.radioInner} />}
              </View>
              <Text style={[styles.city, c.disabled && { color: "#C9C9C9" }]}>{c.name}</Text>
            </TouchableOpacity>
          );
        })}
      </ScrollView>
    </SafeAreaView>
  );
}

const BRAND = "#F8836F";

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

  row: { flexDirection: "row", alignItems: "center", paddingVertical: 12 },
  radioOuter: { width: 18, height: 18, borderRadius: 9, borderWidth: 2, borderColor: "#999", marginRight: 12, alignItems: "center", justifyContent: "center" },
  radioInner: { width: 10, height: 10, borderRadius: 5, backgroundColor: BRAND },
  city: { color: colors.winkBlack },
});
