// app/auth/register.tsx
import React, { useEffect } from "react";
import {
  View,
  Text,
  StyleSheet,
  Pressable,
  Image,
  KeyboardAvoidingView,
  Platform,
  Alert,
} from "react-native";
import { router } from "expo-router";
import AsyncStorage from "@react-native-async-storage/async-storage";
import * as WebBrowser from "expo-web-browser";
import * as Google from "expo-auth-session/providers/google";

WebBrowser.maybeCompleteAuthSession();

const PRIMARY = "#F8836F";
const TEXT_DARK = "#2A2A2A";

export default function RegisterScreen() {
  const [gRequest, gResponse, gPromptAsync] = Google.useAuthRequest({
    clientId: "13028025064-shijghonand27aidvbmps946962maend.apps.googleusercontent.com",
  });

  useEffect(() => {
    if (gResponse?.type === "success") {
      const token = gResponse.authentication?.accessToken;
      if (token) handleGoogleUser(token);
    }
  }, [gResponse]);

  const handleGoogleUser = async (accessToken: string) => {
    try {
      const res = await fetch("https://www.googleapis.com/userinfo/v2/me", {
        headers: { Authorization: `Bearer ${accessToken}` },
      });
      const data = await res.json();
      const session = {
        provider: "google",
        name: data?.name ?? "Usuario Google",
        email: data?.email ?? "",
        picture: data?.picture ?? null,
        token: accessToken,
      };
      await AsyncStorage.setItem("auth_session", JSON.stringify(session));
      router.replace("/tabs/home");
    } catch (e) {
      Alert.alert("Error", "No se pudo obtener el perfil de Google.");
    }
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : undefined}
      style={styles.screen}
    >
      <View style={styles.container}>
        <Image
          source={require("../../assets/logos/wink_background.png")}
          style={styles.logo}
          resizeMode="contain"
        />
        <Text style={styles.title}>Crea tu cuenta en Wink</Text>

        {/* Solo botón Google */}
        <Pressable
          style={[styles.socialBtn, styles.socialGoogle]}
          onPress={() => gPromptAsync()}
          disabled={!gRequest}
        >
          <Image source={require("../../assets/google.png")} style={styles.socialIcon} />
          <Text style={styles.socialTextDark}>Continuar con Google</Text>
        </Pressable>

        {/* Enlace para volver al login */}
        <Text style={styles.footerText}>
          ¿Ya tienes una cuenta?{" "}
          <Text style={styles.linkText} onPress={() => router.push("/auth/login")}>
            Inicia sesión
          </Text>
        </Text>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: "#FFFFFF" },
  container: { flex: 1, alignItems: "center", paddingTop: 80, paddingHorizontal: 24 },
  logo: { width: 120, height: 48 },
  title: { textAlign: "center", color: TEXT_DARK, fontSize: 20, fontWeight: "700", marginTop: 20 },
  socialBtn: {
    width: "88%",
    flexDirection: "row",
    height: 48,
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    elevation: 2,
    marginTop: 20,
  },
  socialGoogle: {
    backgroundColor: "#FFF",
    borderWidth: 1,
    borderColor: "rgba(0,0,0,0.1)",
  },
  socialIcon: { width: 20, height: 20 },
  socialTextDark: { color: TEXT_DARK, fontWeight: "500", fontSize: 14 },
  footerText: { marginTop: 14, textAlign: "center", color: "#9CA3AF" },
  linkText: { color: "#4C7DF0", fontWeight: "600" },
});
