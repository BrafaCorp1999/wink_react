import React, { useState } from "react";
import { SafeAreaView, View, Text, StyleSheet, TouchableOpacity, LayoutAnimation, Platform, UIManager, ScrollView } from "react-native";
import { useRouter } from "expo-router";
import colors from "../../theme/colors";

// Habilitar animaciones en Android
if (Platform.OS === "android" && UIManager.setLayoutAnimationEnabledExperimental) {
  UIManager.setLayoutAnimationEnabledExperimental(true);
}

type QA = { id: string; q: string; a: string };

const DATA: QA[] = [
  { id: "1", q: "Preguntas generales", a: "WINK es una app de moda con IA que te sugiere outfits según ocasión, preferencias y colores." },
  { id: "2", q: "Cómo hacer un pedido", a: "Elige tus productos, agrégalos a la bolsa y confirma el pago. Te notificaremos el estado del envío." },
  { id: "3", q: "Método de pago", a: "Aceptamos tarjetas de crédito/débito, PayPal y pagos contra entrega en zonas habilitadas." },
  { id: "4", q: "Descuento", a: "Activa tus cupones en el checkout. Promociones no acumulables salvo que se indique lo contrario." },
  { id: "5", q: "Envío", a: "Los envíos tardan entre 24 y 72 horas hábiles. Te daremos un tracking cuando salga de almacén." },
  { id: "6", q: "Guía de tallas y cantidad de producto", a: "Cada producto incluye tabla de tallas. Te sugerimos revisar tu talla con nuestras recomendaciones de IA." },
  { id: "7", q: "Características de WINK", a: "IA para outfits, búsqueda por color, armario inteligente, perfil y recomendaciones personalizadas." },
  { id: "8", q: "Sobre la cuenta", a: "Puedes editar tus datos, direcciones y preferencias desde tu perfil." },
  { id: "9", q: "Política de privacidad", a: "Protegemos tus datos siguiendo la normativa vigente. Revisa la política en Configuración." },
  { id: "10", q: "Términos y condiciones", a: "El uso de la app implica la aceptación de nuestros términos. Consúltalos en el menú de perfil." },
  { id: "11", q: "Contáctanos", a: "¿Dudas? Escríbenos por el chat de ayuda o al correo soporte@wink.app." },
];

export default function FAQ() {
  const router = useRouter();
  const [openId, setOpenId] = useState<string | null>(null);

  const toggle = (id: string) => {
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    setOpenId(prev => (prev === id ? null : id));
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#fff" }}>
      {/* AppBar flotante */}
      <View style={{ paddingHorizontal: 16, paddingTop: 8 }}>
        <View style={styles.appbar}>
          <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
            <Text style={{ fontSize: 18 }}>‹</Text>
          </TouchableOpacity>
          <Text style={styles.appbarTitle}>FAQ</Text>
          <View style={{ width: 40 }} />
        </View>
      </View>

      <ScrollView contentContainerStyle={{ paddingHorizontal: 16, paddingVertical: 8, paddingBottom: 40 }}>
        {DATA.map(item => {
          const open = openId === item.id;
          return (
            <View key={item.id} style={styles.card}>
              <TouchableOpacity style={styles.row} onPress={() => toggle(item.id)}>
                <Text numberOfLines={1} style={styles.question}>{item.q}</Text>
                <Text style={styles.chev}>{open ? "▾" : "▸"}</Text>
              </TouchableOpacity>
              {open && (
                <View style={styles.answerWrap}>
                  <Text style={styles.answer}>{item.a}</Text>
                </View>
              )}
            </View>
          );
        })}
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
    marginBottom: 8,
  },
  backBtn: { width: 40, height: 40, borderRadius: 20, alignItems: "center", justifyContent: "center" },
  appbarTitle: { fontWeight: "700", color: colors.winkBlack },

  card: {
    backgroundColor: "#fff",
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "rgba(0,0,0,0.08)",
    marginBottom: 10,
    overflow: "hidden",
  },
  row: {
    paddingHorizontal: 14, paddingVertical: 14,
    flexDirection: "row", alignItems: "center", justifyContent: "space-between",
  },
  question: { color: colors.winkBlack, fontWeight: "600" },
  chev: { color: "#888", marginLeft: 10 },
  answerWrap: { paddingHorizontal: 14, paddingBottom: 12 },
  answer: { color: "#555", lineHeight: 20 },
});
