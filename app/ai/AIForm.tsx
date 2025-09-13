import {
  SafeAreaView,
  ScrollView,
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
} from "react-native";
import colors from "../../theme/colors";
import { useState } from "react";

const occasions = ["Fiesta", "Casual", "Trabajo", "Cena", "Otro"];
const preferences = ["Abrigado", "Fresco", "Pantalón", "Vestido", "Otro"];
const colorPalette = [
  "#FF3B30",
  "#FF9500",
  "#FFD60A",
  "#34C759",
  "#5AC8FA",
  "#5856D6",
  "#FFFFFF",
  "#000000",
];

export default function AIForm({ navigation }: any) {
  const [selectedOccasion, setSelectedOccasion] = useState<string | null>(null);
  const [selectedPreference, setSelectedPreference] = useState<string | null>(null);
  const [selectedColors, setSelectedColors] = useState<string[]>([]);

  const toggleColor = (color: string) => {
    setSelectedColors((prev) =>
      prev.includes(color) ? prev.filter((c) => c !== color) : [...prev, color]
    );
  };

  const handleNext = () => {
    navigation.navigate("ai-result", {
      occasion: selectedOccasion,
      preference: selectedPreference,
      colors: selectedColors,
    });
  };

  const renderButton = (label: string, selected: boolean, onPress: () => void) => (
    <TouchableOpacity
      onPress={onPress}
      style={[styles.optionButton, selected && styles.optionButtonSelected]}
    >
      <Text style={[styles.optionText, selected && styles.optionTextSelected]}>
        {label}
      </Text>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
        {/* Ocasión */}
        <Text style={styles.label}>¿Cuál es la ocasión?</Text>
        <View style={styles.optionsRow}>
          {occasions.map((o) =>
            renderButton(o, selectedOccasion === o, () => setSelectedOccasion(o))
          )}
        </View>

        {/* Preferencia */}
        <Text style={styles.label}>¿Qué prefieres?</Text>
        <View style={styles.optionsRow}>
          {preferences.map((p) =>
            renderButton(p, selectedPreference === p, () => setSelectedPreference(p))
          )}
        </View>

        {/* Colores */}
        <Text style={styles.label}>¿Qué color?</Text>
        <View style={styles.colorsRow}>
          {colorPalette.map((c) => (
            <TouchableOpacity
              key={c}
              onPress={() => toggleColor(c)}
              style={[
                styles.colorCircle,
                { backgroundColor: c },
                selectedColors.includes(c) && styles.colorCircleSelected,
              ]}
            />
          ))}
        </View>

        {/* Botón siguiente */}
        <TouchableOpacity style={styles.nextButton} onPress={handleNext}>
          <Text style={styles.nextButtonText}>Siguiente paso</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.pureWhite },
  container: { padding: 16, paddingBottom: 40 },
  label: { fontSize: 18, fontWeight: "bold", color: colors.winkBlack, marginBottom: 8 },
  optionsRow: { flexDirection: "row", flexWrap: "wrap", marginBottom: 16, gap: 8 },
  optionButton: {
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "#ddd",
    backgroundColor: "#fff",
    marginRight: 8,
    marginBottom: 8,
  },
  optionButtonSelected: { backgroundColor: colors.pureWhite, borderColor: colors.officialPink },
  optionText: { color: colors.winkBlack },
  optionTextSelected: { color: "#fff", fontWeight: "bold" },
  colorsRow: { flexDirection: "row", flexWrap: "wrap", gap: 12, marginBottom: 32 },
  colorCircle: { width: 40, height: 40, borderRadius: 20, borderWidth: 1, borderColor: "#ddd" },
  colorCircleSelected: { borderWidth: 3, borderColor: colors.officialPink },
  nextButton: {
    backgroundColor: colors.officialPink,
    paddingVertical: 16,
    borderRadius: 16,
    alignItems: "center",
  },
  nextButtonText: { color: "#fff", fontWeight: "bold", fontSize: 16 },
});