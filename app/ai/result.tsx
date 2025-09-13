import { SafeAreaView, Text, StyleSheet } from "react-native";
import { useLocalSearchParams } from "expo-router";

export default function AIResult() {
  const { occasion, preference, colors } = useLocalSearchParams();

  return (
    <SafeAreaView style={styles.safe}>
      <Text style={styles.text}>Ocasión: {occasion}</Text>
      <Text style={styles.text}>Preferencia: {preference}</Text>
      <Text style={styles.text}>Colores: {colors}</Text>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, justifyContent: "center", alignItems: "center" },
  text: { fontSize: 18, marginVertical: 8 },
});
