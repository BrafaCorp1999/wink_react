import React from "react";
import {
  SafeAreaView,
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  Dimensions,
  ScrollView,
} from "react-native";
import { useRouter } from "expo-router";

const ORANGE = "#F8836F";
const { width } = Dimensions.get("window");
const H_PAD = 16;
const GUTTER = 12;
const CARD_W = (width - H_PAD * 2 - GUTTER) / 2;
const CARD_H = 110;

// Ajusta a tus nombres de archivo:
const ITEMS = [
  { id: "1", title: "Zapatos",    icon: require("../../assets/icons/zapatos.png") },
  { id: "2", title: "Blusas",     icon: require("../../assets/icons/blusas.png") },
  { id: "3", title: "Chamarras",  icon: require("../../assets/icons/chamarras.png") },
  { id: "4", title: "Vestidos",   icon: require("../../assets/icons/vestidos.png") },
  { id: "5", title: "Camisas",    icon: require("../../assets/icons/camisas.png") },
  { id: "6", title: "Pantalones", icon: require("../../assets/icons/pantalones.png") },
  { id: "7", title: "Poleras",    icon: require("../../assets/icons/poleras.png") },
  { id: "8", title: "Accesorios", icon: require("../../assets/icons/accesorios.png") },
];

export default function Wardrobe() {
  const router = useRouter();

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#fff" }}>
      {/* AppBar flotante */}
      <View style={{ paddingHorizontal: H_PAD, paddingTop: 8 }}>
        <View style={styles.appbar}>
          <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
            <Text style={{ fontSize: 18 }}>‹</Text>
          </TouchableOpacity>
          <Text style={styles.appbarTitle}>Mi Armario</Text>
          <View style={{ width: 40 }} />
        </View>
      </View>

      <ScrollView
        contentContainerStyle={{ paddingHorizontal: H_PAD, paddingTop: 12, paddingBottom: 40 }}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.grid}>
          {ITEMS.map((it) => (
            <TouchableOpacity
              key={it.id}
              activeOpacity={0.9}
              style={[styles.card, styles.shadow]}
              onPress={() => {
                // Aquí más adelante puedes navegar al listado de esa categoría
                // router.push(`/wardrobe/${it.id}`)
              }}
            >
              <Image
                source={it.icon}
                style={{ width: 48, height: 48, tintColor: ORANGE, marginBottom: 8 }}
                resizeMode="contain"
              />
              <Text style={styles.cardLabel}>{it.title}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  appbar: {
    height: 44,
    backgroundColor: "#fff",
    borderRadius: 22,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 8,
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 3 },
    elevation: 4,
  },
  backBtn: {
    width: 40, height: 40, borderRadius: 20,
    alignItems: "center", justifyContent: "center",
  },
  appbarTitle: { fontWeight: "700", color: "#1F1F1F" },

  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
  },
  card: {
    width: CARD_W,
    height: CARD_H,
    backgroundColor: "#fff",
    borderRadius: 18,
    borderWidth: 1,
    borderColor: "rgba(0,0,0,0.06)",
    marginBottom: GUTTER,
    alignItems: "center",
    justifyContent: "center",
  },
  shadow: {
    shadowColor: "#000",
    shadowOpacity: 0.07,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 },
    elevation: 3,
  },
  cardLabel: {
    marginTop: 4,
    fontWeight: "700",
    color: "#1F1F1F",
  },
});
