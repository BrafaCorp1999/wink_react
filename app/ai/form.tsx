import React, { useMemo, useRef, useState } from "react";
import {
  SafeAreaView,
  ScrollView,
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  PanResponder,
  LayoutChangeEvent,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import colors from "../../theme/colors";

const occasions = ["Fiesta", "Casual", "Trabajo", "Cena", "Otro"];
const preferences = ["Abrigado", "Fresco", "Pantalón", "Vestido", "Otro"];

/** Utils */
const hslToHex = (h: number, s: number, l: number) => {
  s /= 100; l /= 100;
  const C = (1 - Math.abs(2 * l - 1)) * s;
  const X = C * (1 - Math.abs(((h / 60) % 2) - 1));
  const m = l - C / 2;
  let r = 0, g = 0, b = 0;
  if (0 <= h && h < 60) [r, g, b] = [C, X, 0];
  else if (60 <= h && h < 120) [r, g, b] = [X, C, 0];
  else if (120 <= h && h < 180) [r, g, b] = [0, C, X];
  else if (180 <= h && h < 240) [r, g, b] = [0, X, C];
  else if (240 <= h && h < 300) [r, g, b] = [X, 0, C];
  else if (300 <= h && h < 360) [r, g, b] = [C, 0, X];
  const toHex = (v: number) => {
    const hv = Math.round((v + m) * 255).toString(16).padStart(2, "0");
    return hv;
  };
  return `#${toHex(r)}${toHex(g)}${toHex(b)}`.toUpperCase();
};

export default function AIForm() {
  const router = useRouter();
  const [selectedOccasion, setSelectedOccasion] = useState<string | null>(null);
  const [selectedPreference, setSelectedPreference] = useState<string | null>(null);
  const [selectedColors, setSelectedColors] = useState<string[]>([]);

  // Hue slider state
  const [trackW, setTrackW] = useState(1);
  const [thumbX, setThumbX] = useState(0);     // px position over track
  const [sat, setSat] = useState(100);         // fijo 100 (puedes añadir otro slider si quieres)
  const [light, setLight] = useState(50);      // fijo 50
  const trackRef = useRef({ x: 0, w: 1 });

  const hue = useMemo(() => Math.min(359, Math.max(0, Math.round((thumbX / trackW) * 359))), [thumbX, trackW]);
  const currentColor = useMemo(() => hslToHex(hue, sat, light), [hue, sat, light]);

  const onTrackLayout = (e: LayoutChangeEvent) => {
    const w = e.nativeEvent.layout.width;
    setTrackW(w);
    trackRef.current.w = w;
  };

  const pan = useMemo(
    () =>
      PanResponder.create({
        onStartShouldSetPanResponder: () => true,
        onMoveShouldSetPanResponder: () => true,
        onPanResponderGrant: (evt) => {
          const x = evt.nativeEvent.locationX;
          const clamped = Math.max(0, Math.min(x, trackRef.current.w));
          setThumbX(clamped);
        },
        onPanResponderMove: (_, g) => {
          const x = g.dx + thumbX; // not perfect on first move; we’ll recalc from move event:
        },
        onPanResponderRelease: () => {},
        // onPanResponderMoveCapture: (evt) => {
        //   const x = evt.nativeEvent.locationX;
        //   const clamped = Math.max(0, Math.min(x, trackRef.current.w));
        //   setThumbX(clamped);
        // },
      }),
    [thumbX]
  );

  const addCurrentColor = () => {
    setSelectedColors((prev) =>
      prev.includes(currentColor) ? prev : [...prev, currentColor]
    );
  };

  const removeColor = (c: string) =>
    setSelectedColors((prev) => prev.filter((x) => x !== c));

  const handleNext = () => {
    router.push({
      pathname: "/ai/result",
      params: {
        occasion: selectedOccasion ?? "",
        preference: selectedPreference ?? "",
        colors: JSON.stringify(selectedColors),
      },
    });
  };

  const renderPill = (label: string, selected: boolean, onPress: () => void) => (
    <TouchableOpacity
      onPress={onPress}
      style={[styles.pill, selected && styles.pillSelected]}
    >
      <Text style={[styles.pillText, selected && styles.pillTextSelected]}>{label}</Text>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.safe}>
      {/* AppBar flotante */}
      <View style={styles.appbarWrap}>
        <View style={styles.appbar}>
          <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
            <Text style={{ fontSize: 18 }}>‹</Text>
          </TouchableOpacity>
          <Text style={styles.appbarTitle}>Winki (IA)</Text>
          <View style={{ width: 40 }} />{/* spacer para centrar título */}
        </View>
      </View>

      <ScrollView contentContainerStyle={styles.container}>
        {/* Título */}
        <Text style={styles.title}>Diseña tu outfit ✨</Text>
        <Text style={styles.subtitle}>
          Selecciona ocasión, estilo y colores para que Winki te sugiera un look.
        </Text>

        {/* Ocasión */}
        <Text style={styles.label}>¿Cuál es la ocasión?</Text>
        <View style={styles.rowWrap}>
          {occasions.map((o) => renderPill(o, selectedOccasion === o, () => setSelectedOccasion(o)))}
        </View>

        {/* Preferencia */}
        <Text style={styles.label}>¿Qué prefieres?</Text>
        <View style={styles.rowWrap}>
          {preferences.map((p) => renderPill(p, selectedPreference === p, () => setSelectedPreference(p)))}
        </View>

        {/* Paleta abierta (Hue slider + preview + añadir) */}
        <Text style={styles.label}>Colores (arrastra para elegir)</Text>

        {/* Preview + Añadir */}
        <View style={styles.previewRow}>
          <View style={[styles.previewSwatch, { backgroundColor: currentColor }]} />
          <Text style={styles.previewHex}>{currentColor}</Text>
          <TouchableOpacity onPress={addCurrentColor} style={styles.addBtn}>
            <Text style={styles.addBtnText}>Añadir</Text>
          </TouchableOpacity>
        </View>

        {/* Hue track */}
        <View style={styles.hueWrap} onLayout={onTrackLayout} {...pan.panHandlers}>
          <LinearGradient
            colors={["#FF0000","#FFFF00","#00FF00","#00FFFF","#0000FF","#FF00FF","#FF0000"]}
            start={{ x: 0, y: 0.5 }}
            end={{ x: 1, y: 0.5 }}
            style={styles.hueTrack}
          />
          <View style={[styles.thumb, { left: Math.max(0, Math.min(thumbX - 10, trackW - 20)) }]} />
        </View>

        {/* Seleccionados */}
        {selectedColors.length > 0 && (
          <>
            <Text style={[styles.label, { marginTop: 16 }]}>Colores seleccionados</Text>
            <View style={styles.selectedRow}>
              {selectedColors.map((c) => (
                <TouchableOpacity
                  key={c}
                  onLongPress={() => removeColor(c)}
                  style={[styles.selectedSwatch, { backgroundColor: c }]}
                />
              ))}
            </View>
            <Text style={styles.helpText}>Mantén presionado un color para quitarlo</Text>
          </>
        )}

        {/* Continuar */}
        <TouchableOpacity
          style={[styles.cta, !(selectedOccasion && selectedPreference) && { opacity: 0.5 }]}
          disabled={!(selectedOccasion && selectedPreference)}
          onPress={handleNext}
        >
          <Text style={styles.ctaText}>Generar Outfit</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.pureWhite },

  /** AppBar flotante */
  appbarWrap: { paddingHorizontal: 16, paddingTop: 8 },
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
  appbarTitle: { fontWeight: "700", color: colors.winkBlack },

  container: { padding: 16, paddingBottom: 40 },

  title: {
    fontSize: 24, fontWeight: "800",
    color: colors.winkBlack, textAlign: "center", marginTop: 12,
  },
  subtitle: {
    fontSize: 14, color: "#555", textAlign: "center", marginTop: 6, marginBottom: 20,
  },

  label: { fontSize: 16, fontWeight: "700", color: colors.winkBlack, marginBottom: 10 },
  rowWrap: { flexDirection: "row", flexWrap: "wrap", gap: 10, marginBottom: 18 },

  pill: {
    paddingVertical: 10, paddingHorizontal: 18,
    borderRadius: 22, borderWidth: 1, borderColor: "#ddd", backgroundColor: "#fff",
  },
  pillSelected: { backgroundColor: colors.officialPink, borderColor: colors.officialPink },
  pillText: { color: colors.winkBlack, fontSize: 14 },
  pillTextSelected: { color: "#fff", fontWeight: "700" },

  previewRow: { flexDirection: "row", alignItems: "center", gap: 12, marginBottom: 12 },
  previewSwatch: { width: 36, height: 36, borderRadius: 10, borderWidth: 1, borderColor: "#ddd" },
  previewHex: { fontWeight: "700", color: colors.winkBlack },
  addBtn: {
    marginLeft: "auto",
    paddingHorizontal: 14, paddingVertical: 8,
    borderRadius: 12, borderWidth: 2, borderColor: colors.officialPink,
  },
  addBtnText: { color: colors.officialPink, fontWeight: "700" },

  hueWrap: { height: 34, justifyContent: "center", marginBottom: 24 },
  hueTrack: { height: 14, borderRadius: 7 },
  thumb: {
    position: "absolute", width: 20, height: 20, borderRadius: 10,
    borderWidth: 2, borderColor: "#fff", backgroundColor: "#0002",
    top: 7,
    shadowColor: "#000", shadowOpacity: 0.15, shadowRadius: 4, shadowOffset: { width: 0, height: 2 },
    elevation: 2,
  },

  selectedRow: { flexDirection: "row", flexWrap: "wrap", gap: 10, marginBottom: 10 },
  selectedSwatch: { width: 40, height: 40, borderRadius: 10, borderWidth: 1, borderColor: "#ddd" },
  helpText: { fontSize: 12, color: "#777", marginBottom: 10 },

  cta: {
    backgroundColor: colors.officialPink,
    paddingVertical: 16, borderRadius: 28, alignItems: "center",
  },
  ctaText: { color: "#fff", fontWeight: "800", fontSize: 16 },
});
