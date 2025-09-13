import React from "react";
import { View, Text, StyleSheet, Image, ScrollView, TouchableOpacity } from "react-native";
import { useRouter } from "expo-router";
import AsyncStorage from "@react-native-async-storage/async-storage";

export default function ProfileScreen() {
  const router = useRouter();

  const handleLogout = async () => {
    await AsyncStorage.removeItem("auth_session");
    router.replace("/auth/login");
  };

  return (
    <ScrollView style={styles.container}>
      {/* Cabecera con avatar */}
      <View style={styles.profileContainer}>
        <Image
          source={{ uri: "https://randomuser.me/api/portraits/men/75.jpg" }}
          style={styles.avatar}
        />
        <Text style={styles.name}>Bryan Laske</Text>
        <Text style={styles.email}>bryan.laske@gmail.com</Text>
      </View>

      {/* Opciones de menú */}
      <View style={styles.menu}>
        <TouchableOpacity onPress={() => router.push("/profile/purchase-history")}>
          <Text style={styles.menuItem}>🛒 Historial de compra</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={() => router.push("/profile/faq")}>
          <Text style={styles.menuItem}>❓ FAQ</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={() => router.push("/location/countries")}>
          <Text style={styles.menuItem}>🌍 España</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.separator} />

      <View style={styles.menu}>
        <Text style={styles.menuItem}>🔐 Cambiar contraseña</Text>
        <Text style={styles.menuItem}>📜 Política de privacidad</Text>
        <Text style={styles.menuItem}>💸 Reembolso</Text>
        <Text style={styles.menuItem}>💬 Chatear con el administrador</Text>
        <Text style={styles.menuItem}>ℹ️ Sobre WINK</Text>
      </View>

      <View style={styles.separator} />

      {/* Botón cerrar sesión */}
      <TouchableOpacity style={styles.logoutBtn} onPress={handleLogout}>
        <Text style={styles.logoutText}>🚪 Cerrar sesión</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff", paddingHorizontal: 20 },
  profileContainer: { alignItems: "center", marginVertical: 20 },
  avatar: { width: 80, height: 80, borderRadius: 40, marginBottom: 10 },
  name: { fontSize: 18, fontWeight: "600" },
  email: { fontSize: 14, color: "gray" },
  menu: { marginVertical: 10 },
  menuItem: { fontSize: 16, paddingVertical: 12 },
  separator: { height: 1, backgroundColor: "#eee", marginVertical: 10 },
  logoutBtn: {
    marginTop: 20,
    backgroundColor: "#F8836F",
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: "center",
  },
  logoutText: { color: "#fff", fontSize: 16, fontWeight: "600" },
});
