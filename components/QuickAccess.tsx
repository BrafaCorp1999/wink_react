// components/QuickAccess.tsx
import { ScrollView, View, Text, TouchableOpacity, StyleSheet, Image } from "react-native";
import colors from "../theme/colors";
import { useRouter } from "expo-router";

const quickItems = [
    { id: "1", label: "AI Stylist", route: "/stylist", icon: require("../assets/icons/quick_access/star.png") },
    { id: "2", label: "Favoritos", route: "/favorites", icon: require("../assets/icons/quick_access/heart.png") },
    { id: "3", label: "Tiendas", route: "/stores", icon: require("../assets/icons/quick_access/shop.png") },
    { id: "4", label: "Mi Armario", route: "/wardrobe", icon: require("../assets/icons/quick_access/wardrobe.png") },
    { id: "5", label: "Publicar Outfit", route: "/search", icon: require("../assets/icons/quick_access/upload.png") },
];

export default function QuickAccess() {
  const router = useRouter();

  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.container}
    >
      {quickItems.map((item) => (
        <TouchableOpacity
          key={item.id}
          style={styles.button}
          onPress={() => router.push(item.route)}
        >
          <Image source={item.icon} style={styles.icon} />
          <Text style={styles.label}>{item.label}</Text>
        </TouchableOpacity>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 16,
  },
  button: {
    width: 100,
    height: 120,
    backgroundColor: colors.pureWhite, // relleno blanco
    borderRadius: 16,
    marginRight: 16,
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#000", // sombra iOS
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5, // sombra Android
  },
  icon: {
    width: 48,
    height: 48,
    marginBottom: 8,
    resizeMode: "contain",
  },
  label: {
    fontSize: 12,
    color: colors.winkBlack,
    textAlign: "center",
  },
});

