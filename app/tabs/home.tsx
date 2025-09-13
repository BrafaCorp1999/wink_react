import React from "react";
import { useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import AsyncStorage from "@react-native-async-storage/async-storage";
import {
  SafeAreaView,
  ScrollView,
  View,
  Text,
  StyleSheet,
  TextInput,
  Image,
  ImageBackground,
  Pressable,
  Dimensions,
} from "react-native";

const { width } = Dimensions.get("window");
const router = useRouter();
// Paleta rápida
const COLORS = {
  white: "#FFFFFF",
  textDark: "#2A2A2A",
  grayLight: "#F2F2F2",
  brand: "#F8836F",
  brandSoft: "rgba(248, 131, 111, 0.1)",
  shadow: "#000",
};

// ====== TUS ASSETS LOCALES ======
const BANNERS = [
  { id: "1", src: require("../../assets/images/banners/banner1.png"), title: "Vestidos de la semana" },
  { id: "2", src: require("../../assets/images/banners/banner2.png"), title: "Zapatos de la semana" },
];

const QUICK = [
  { id: "q1", label: "Winki (IA)",     src: require("../../assets/icons/quick_access/star.png") },
  { id: "q2", label: "Favoritos", src: require("../../assets/icons/quick_access/heart.png") },
  { id: "q3", label: "Tiendas",   src: require("../../assets/icons/quick_access/shop.png") },
  { id: "q4", label: "Mi Armario",src: require("../../assets/icons/quick_access/wardrobe.png") },
  { id: "q5", label: "Publicar",  src: require("../../assets/icons/quick_access/upload.png") },
];

const CATEGORIES = [
  { id: "c1", title: "ACCESORIOS", src: require("../../assets/images/categories/cat1.png") },
  { id: "c2", title: "BOLSOS", src: require("../../assets/images/categories/cat2.png") },
  { id: "c3", title: "ZAPATOS",    src: require("../../assets/images/categories/cat3.png") },
];

const onLogout = async () => {
  await AsyncStorage.removeItem("auth_session");
  router.replace("/auth/login");
};

export default function Home() {
  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView
        style={styles.container}
        contentContainerStyle={{ paddingBottom: 50, paddingTop: 12 }} // 👈 padding top adicional
        showsVerticalScrollIndicator={false}
      >
        {/* Saludo con avatar */}
        <View style={styles.section}>
          <View style={[styles.greetCard, styles.shadow]}>
            <Image
              source={{ uri: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&q=80" }}
              style={styles.avatar}
            />
            <View style={{ flex: 1 }}>
              <Text style={styles.greetText}>Welcome, !</Text>
            </View>
            <Pressable onPress={onLogout}>
        <Ionicons name="exit-outline" size={26} color="#333" />
      </Pressable>
          </View>
        </View>

        {/* Buscador + botón filtros */}
        <View style={styles.section}>
  <View style={styles.searchRow}>
    {/* TODA la caja del buscador es clickeable */}
    <Pressable style={styles.searchBox} onPress={() => router.push("/search")}>
      {/* que no reciba eventos de tacto */}
      <View pointerEvents="none" style={{ flex: 1, flexDirection: "row", alignItems: "center" }}>
        {/* si quieres un ícono aquí, pon <Image .../> */}
        <TextInput
          value=""
          placeholder="Buscar..."
          placeholderTextColor="#9CA3AF"
          style={styles.searchInput}
          editable={false}           // <- evita foco
        />
      </View>
    </Pressable>

    <Pressable style={[styles.filterBtn, styles.shadow]} onPress={() => router.push("/search")}>
      <Text style={{ color: "#fff", fontWeight: "700" }}>⚙︎</Text>
    </Pressable>
  </View>
</View>

        {/* Banners (locales) */}
        <View style={styles.section}>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            snapToInterval={cardWidth}
            decelerationRate="fast"
            snapToAlignment="center"
          >
            {BANNERS.map((b) => (
              <ImageBackground
                key={b.id}
                source={b.src}
                style={styles.banner}
                imageStyle={styles.bannerImg}
              >
                <Text style={styles.bannerText}>{b.title}</Text>
              </ImageBackground>
            ))}
          </ScrollView>
        </View>

        {/* Accesos rápidos (locales) */}
<View style={styles.section}>
  <ScrollView horizontal showsHorizontalScrollIndicator={false}>
    {QUICK.map((q) => (
      <Pressable
      key={q.id}
      style={[styles.quickCard, styles.shadow]}
      onPress={() => {
        if (q.label === "Winki (IA)") router.push("/ai/form");
        else if (q.label === "Tiendas") router.push("/stores");
        else if (q.label === "Mi Armario") router.push("/wardrobe"); // 👈 aquí
      }}
    >
      <Image source={q.src} style={{ width: 55, height: 55 }} />
      <Text style={styles.quickLabel}>{q.label}</Text>
    </Pressable>
    ))}
  </ScrollView>
</View>

        {/* Título Categorías */}
        <View style={[styles.section, { marginBottom: 8 }]}>
          <Text style={styles.categoriesTitle}>Categorías</Text>
        </View>

        {/* Tarjetas de categorías (locales) */}
        <View style={styles.section}>
          {CATEGORIES.map((c) => (
            <ImageBackground
              key={c.id}
              source={c.src}
              style={styles.categoryCard}
              imageStyle={styles.categoryImg}
            >
              <Text style={styles.categoryText}>{c.title}</Text>
            </ImageBackground>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const cardRadius = 20;
const horizontalPad = 16;
const cardWidth = width - horizontalPad * 2;

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: COLORS.white },
  container: { flex: 1, backgroundColor: COLORS.white },
  section: { paddingHorizontal: horizontalPad, marginBottom: 16 },

  // Greet
  greetCard: {
    backgroundColor: "#FFF7F5",
    borderRadius: cardRadius,
    padding: 14,
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  avatar: { width: 36, height: 36, borderRadius: 18 },
  greetText: { color: COLORS.textDark, fontWeight: "700" },

  // Search
  searchRow: { flexDirection: "row", alignItems: "center", gap: 12 },
  searchBox: {
    flex: 1,
    height: 48,
    borderRadius: cardRadius,
    backgroundColor: COLORS.grayLight,
    paddingHorizontal: 14,
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  searchInput: { flex: 1, color: COLORS.textDark },
  filterBtn: {
    width: 48,
    height: 48,
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: COLORS.brand,
  },

  // Banner
  banner: { width: cardWidth, height: 150, marginRight: 12, justifyContent: "flex-end" },
  bannerImg: { borderRadius: cardRadius },
  bannerText: { color: COLORS.white, fontWeight: "800", fontSize: 20, padding: 14 },

  // Quick actions
  quickCard: {
    width: 92,
    height: 88,
    backgroundColor: COLORS.white,
    borderRadius: cardRadius,
    borderWidth: 1,
    borderColor: "rgba(0,0,0,0.06)",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 12,
    padding: 8,
  },
  quickIconWrap: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: COLORS.brandSoft,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 6,
  },
  quickLabel: { fontSize: 12, color: COLORS.textDark, fontWeight: "600" },

  // Categories
  categoriesTitle: { fontSize: 22, fontWeight: "bold", color: COLORS.textDark },
  categoryCard: { width: cardWidth, height: 160, marginBottom: 14, justifyContent: "flex-end" },
  categoryImg: { borderRadius: cardRadius },
  categoryText: { color: COLORS.white, fontWeight: "800", fontSize: 22, padding: 14 },

  // Shadow
  shadow: {
    shadowColor: COLORS.shadow,
    shadowOpacity: 0.08,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 },
    elevation: 4,
  },
});
