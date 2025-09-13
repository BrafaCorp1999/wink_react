import React, { useEffect } from 'react';
import {
  View,
  Text,
  KeyboardAvoidingView,
  Platform,
  Image,
  Pressable,
  TextInput,
  StyleSheet,
  Alert,
} from 'react-native';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';

import * as WebBrowser from 'expo-web-browser';
import * as Google from 'expo-auth-session/providers/google';
import * as Facebook from 'expo-auth-session/providers/facebook';

WebBrowser.maybeCompleteAuthSession();

const PRIMARY = '#F8836F';
const TEXT_DARK = '#2A2A2A';

export default function LoginScreen() {
  // ------- Auto-login si ya hay sesión guardada -------
  useEffect(() => {
    (async () => {
      const saved = await AsyncStorage.getItem('auth_session');
      if (saved) {
        router.replace('/tabs/home');
      }
    })();
  }, []);

  // ------- GOOGLE -------
  const [gRequest, gResponse, gPromptAsync] = Google.useAuthRequest({
    // Usa tu clientId de Google:
    clientId: '813028025064-shijghonand27aidvbmps946962maend.apps.googleusercontent.com',
    // iosClientId: '<TU-CLIENT-ID>.apps.googleusercontent.com',
    // androidClientId: '<TU-CLIENT-ID>.apps.googleusercontent.com',
    // webClientId: '<TU-CLIENT-ID>.apps.googleusercontent.com',
    // scopes por defecto incluyen "profile email"
  });

  useEffect(() => {
    if (gResponse?.type === 'success') {
      const token = gResponse.authentication?.accessToken;
      if (token) handleGoogleUser(token);
    }
  }, [gResponse]);

  const handleGoogleUser = async (accessToken: string) => {
    try {
      const res = await fetch('https://www.googleapis.com/userinfo/v2/me', {
        headers: { Authorization: `Bearer ${accessToken}` },
      });
      const data = await res.json();
      // data: { id, name, given_name, family_name, picture, email, ... }
      const session = {
        provider: 'google',
        name: data?.name ?? 'Usuario Google',
        email: data?.email ?? '',
        picture: data?.picture ?? null,
        token: accessToken,
      };
      await AsyncStorage.setItem('auth_session', JSON.stringify(session));
      router.replace('/tabs/home');
    } catch (e) {
      Alert.alert('Error', 'No se pudo obtener el perfil de Google.');
    }
  };

  // ------- FACEBOOK -------
  const [fRequest, fResponse, fPromptAsync] = Facebook.useAuthRequest({
    clientId: '<TU_FACEBOOK_APP_ID>',
  });

  useEffect(() => {
    if (fResponse?.type === 'success') {
      const { access_token } = fResponse.params as any;
      if (access_token) handleFacebookUser(access_token);
    }
  }, [fResponse]);

  const handleFacebookUser = async (accessToken: string) => {
    try {
      const res = await fetch(
        `https://graph.facebook.com/me?fields=id,name,picture.type(large),email&access_token=${accessToken}`
      );
      const data = await res.json();
      // data: { id, name, email, picture:{ data:{ url } } }
      const session = {
        provider: 'facebook',
        name: data?.name ?? 'Usuario Facebook',
        email: data?.email ?? '',
        picture: data?.picture?.data?.url ?? null,
        token: accessToken,
      };
      await AsyncStorage.setItem('auth_session', JSON.stringify(session));
      router.replace('/tabs/home');
    } catch (e) {
      Alert.alert('Error', 'No se pudo obtener el perfil de Facebook.');
    }
  };

  // ------- Login “demo” con inputs (local) -------
  const onLocalLogin = async () => {
    // Valida inputs si quieres; por ahora demo local
    await AsyncStorage.setItem(
      'auth_session',
      JSON.stringify({ provider: 'local', name: 'Demo', email: 'demo@wink.app' })
    );
    router.replace('/tabs/home');
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      style={styles.screen}
    >
      <View style={styles.container}>
        {/* Logo */}
        <Image
          source={require('../../assets/logos/wink_background.png')}
          style={styles.logo}
          resizeMode="contain"
        />

        {/* Título */}
        <Text style={styles.title}>
          Solo regístrate y{'\n'}descubre lo fácil que{'\n'}es transaccionar.
        </Text>

        {/* Botones sociales */}
        <View style={styles.socialRow}>
          <Pressable
            style={[styles.socialBtn, styles.socialGoogle]}
            onPress={() => gPromptAsync()}
            disabled={!gRequest}
          >
            <Image source={require('../../assets/google.png')} style={styles.socialIcon} />
            <Text style={styles.socialTextDark}>Google</Text>
          </Pressable>

          <Pressable
            style={[styles.socialBtn, styles.socialFacebook]}
            onPress={() => fPromptAsync()}
            disabled={!fRequest}
          >
            <Image source={require('../../assets/facebook.png')} style={styles.socialIcon} />
            <Text style={styles.socialTextLight}>Facebook</Text>
          </Pressable>
        </View>

        {/* Inputs locales (opcionales) */}
        <View style={styles.inputWrap}>
          <Ionicons name="person-outline" size={20} color="#666" style={{ marginRight: 8 }} />
          <TextInput
            placeholder="Usuario"
            placeholderTextColor="#9CA3AF"
            autoCapitalize="none"
            style={styles.input}
          />
        </View>

        <View style={[styles.inputWrap, { marginTop: 12 }]}>
          <Ionicons name="lock-closed-outline" size={20} color="#666" style={{ marginRight: 8 }} />
          <TextInput
            placeholder="Contraseña"
            placeholderTextColor="#9CA3AF"
            secureTextEntry
            style={styles.input}
          />
          <Ionicons name="eye-off-outline" size={20} color="#999" style={{ marginLeft: 8 }} />
        </View>

        {/* Botón principal (demo local) */}
        <Pressable style={styles.primaryBtn} onPress={onLocalLogin}>
          <Text style={styles.primaryBtnText}>Ingresar</Text>
        </Pressable>

        {/* Link a registro */}
        <Text style={styles.footerText}>
          ¿Aún no tienes una cuenta?{' '}
          <Text style={styles.linkText} onPress={() => router.push('/auth/register')}>
            Regístrate
          </Text>
        </Text>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#FFFFFF' },
  container: {
    flex: 1,
    alignItems: 'center',
    paddingTop: 80,
    paddingHorizontal: 24,
  },
  logo: { width: 120, height: 48 },
  title: {
    textAlign: 'center',
    color: TEXT_DARK,
    fontSize: 20,
    fontWeight: '700',
    lineHeight: 28,
    marginTop: 20,
  },
  socialRow: {
    flexDirection: 'row',
    width: '88%',
    justifyContent: 'space-between',
    gap: 12,
    marginTop: 20,
  },
  socialBtn: {
    flex: 1,
    flexDirection: 'row',
    height: 48,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    elevation: 2,
  },
  socialGoogle: {
    backgroundColor: '#FFF',
    borderWidth: 1,
    borderColor: 'rgba(0,0,0,0.1)',
  },
  socialFacebook: { backgroundColor: '#1877F2' },
  socialIcon: { width: 20, height: 20 },
  socialTextDark: { color: TEXT_DARK, fontWeight: '500', fontSize: 14 },
  socialTextLight: { color: '#FFF', fontWeight: '600', fontSize: 14 },

  inputWrap: {
    width: '88%',
    height: 48,
    backgroundColor: '#F2F2F2',
    borderRadius: 16,
    paddingHorizontal: 14,
    marginTop: 20,
    flexDirection: 'row',
    alignItems: 'center',
  },
  input: { flex: 1, color: TEXT_DARK, fontSize: 15 },

  primaryBtn: {
    width: '88%',
    height: 48,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: PRIMARY,
    marginTop: 20,
  },
  primaryBtnText: { color: '#FFF', fontWeight: '600' },

  footerText: { marginTop: 14, textAlign: 'center', color: '#9CA3AF' },
  linkText: { color: '#4C7DF0', fontWeight: '600' },
});

// // app/auth/login.tsx
// import React, { useEffect } from "react";
// import {
//   View,
//   Text,
//   KeyboardAvoidingView,
//   Platform,
//   Image,
//   Pressable,
//   TextInput,
//   StyleSheet,
//   Alert,
// } from "react-native";
// import { router } from "expo-router";
// import { Ionicons } from "@expo/vector-icons";
// import AsyncStorage from "@react-native-async-storage/async-storage";

// import * as WebBrowser from "expo-web-browser";
// import * as Google from "expo-auth-session/providers/google";

// WebBrowser.maybeCompleteAuthSession();

// const PRIMARY = "#F8836F";
// const TEXT_DARK = "#2A2A2A";

// export default function LoginScreen() {
//   // ------- Revisar sesión guardada -------
//   useEffect(() => {
//     (async () => {
//       const saved = await AsyncStorage.getItem("auth_session");
//       if (saved) {
//         router.replace("/tabs/home");
//       }
//     })();
//   }, []);

//   // ------- GOOGLE -------
//   const [gRequest, gResponse, gPromptAsync] = Google.useAuthRequest({
//     clientId: "813028025064-shijghonand27aidvbmps946962maend.apps.googleusercontent.com", // 👈 de Google Cloud
//     scopes: ["profile", "email"],
//   });

//   useEffect(() => {
//     if (gResponse?.type === "success") {
//       const token = gResponse.authentication?.accessToken;
//       if (token) handleGoogleUser(token);
//     }
//   }, [gResponse]);

//   const handleGoogleUser = async (accessToken: string) => {
//     try {
//       const res = await fetch("https://www.googleapis.com/userinfo/v2/me", {
//         headers: { Authorization: `Bearer ${accessToken}` },
//       });
//       const data = await res.json();
//       const session = {
//         provider: "google",
//         name: data?.name ?? "Usuario Google",
//         email: data?.email ?? "",
//         picture: data?.picture ?? null,
//         token: accessToken,
//       };
//       await AsyncStorage.setItem("auth_session", JSON.stringify(session));
//       router.replace("/tabs/home");
//     } catch (e) {
//       Alert.alert("Error", "No se pudo obtener el perfil de Google.");
//     }
//   };

//   // ------- Login local (demo) -------
//   const onLocalLogin = async () => {
//     await AsyncStorage.setItem(
//       "auth_session",
//       JSON.stringify({ provider: "local", name: "Demo", email: "demo@wink.app" })
//     );
//     router.replace("/tabs/home");
//   };

//   return (
//     <KeyboardAvoidingView
//       behavior={Platform.OS === "ios" ? "padding" : undefined}
//       style={styles.screen}
//     >
//       <View style={styles.container}>
//         {/* Logo */}
//         <Image
//           source={require("../../assets/logos/wink_background.png")}
//           style={styles.logo}
//           resizeMode="contain"
//         />

//         {/* Título */}
//         <Text style={styles.title}>
//           Solo regístrate y{"\n"}descubre lo fácil que{"\n"}es transaccionar.
//         </Text>

//         {/* Botón Google */}
//         <Pressable
//           style={[styles.socialBtn, styles.socialGoogle]}
//           onPress={() => gPromptAsync()}
//           disabled={!gRequest}
//         >
//           <Image source={require("../../assets/google.png")} style={styles.socialIcon} />
//           <Text style={styles.socialTextDark}>Continuar con Google</Text>
//         </Pressable>

//         {/* Inputs locales */}
//         <View style={styles.inputWrap}>
//           <Ionicons name="person-outline" size={20} color="#666" style={{ marginRight: 8 }} />
//           <TextInput
//             placeholder="Usuario"
//             placeholderTextColor="#9CA3AF"
//             autoCapitalize="none"
//             style={styles.input}
//           />
//         </View>

//         <View style={[styles.inputWrap, { marginTop: 12 }]}>
//           <Ionicons name="lock-closed-outline" size={20} color="#666" style={{ marginRight: 8 }} />
//           <TextInput
//             placeholder="Contraseña"
//             placeholderTextColor="#9CA3AF"
//             secureTextEntry
//             style={styles.input}
//           />
//           <Ionicons name="eye-off-outline" size={20} color="#999" style={{ marginLeft: 8 }} />
//         </View>

//         {/* Botón local */}
//         <Pressable style={styles.primaryBtn} onPress={onLocalLogin}>
//           <Text style={styles.primaryBtnText}>Ingresar</Text>
//         </Pressable>
//       </View>
//     </KeyboardAvoidingView>
//   );
// }

// const styles = StyleSheet.create({
//   screen: { flex: 1, backgroundColor: "#FFFFFF" },
//   container: {
//     flex: 1,
//     alignItems: "center",
//     paddingTop: 80,
//     paddingHorizontal: 24,
//   },
//   logo: { width: 120, height: 48 },
//   title: {
//     textAlign: "center",
//     color: TEXT_DARK,
//     fontSize: 20,
//     fontWeight: "700",
//     lineHeight: 28,
//     marginTop: 20,
//   },
//   socialBtn: {
//     width: "88%",
//     flexDirection: "row",
//     height: 48,
//     borderRadius: 16,
//     alignItems: "center",
//     justifyContent: "center",
//     gap: 8,
//     elevation: 2,
//     marginTop: 20,
//   },
//   socialGoogle: {
//     backgroundColor: "#FFF",
//     borderWidth: 1,
//     borderColor: "rgba(0,0,0,0.1)",
//   },
//   socialIcon: { width: 20, height: 20 },
//   socialTextDark: { color: TEXT_DARK, fontWeight: "500", fontSize: 14 },
//   inputWrap: {
//     width: "88%",
//     height: 48,
//     backgroundColor: "#F2F2F2",
//     borderRadius: 16,
//     paddingHorizontal: 14,
//     marginTop: 20,
//     flexDirection: "row",
//     alignItems: "center",
//   },
//   input: { flex: 1, color: TEXT_DARK, fontSize: 15 },
//   primaryBtn: {
//     width: "88%",
//     height: 48,
//     borderRadius: 16,
//     alignItems: "center",
//     justifyContent: "center",
//     backgroundColor: PRIMARY,
//     marginTop: 20,
//   },
//   primaryBtnText: { color: "#FFF", fontWeight: "600" },
// });
