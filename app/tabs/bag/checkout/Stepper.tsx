import React from "react";
import { View, Text, StyleSheet } from "react-native";

export default function Stepper({ step }: { step: 1 | 2 | 3 }) {
  const dot = (n: 1 | 2 | 3, label: string) => {
    const active = step === n;
    const done = step > n;
    return (
      <View style={styles.step}>
        <View style={[
          styles.circle,
          active && { borderColor: "#F8836F" },
          done && { backgroundColor: "#F8836F", borderColor: "#F8836F" },
        ]}>
          <Text style={[
            styles.circleText,
            (active || done) && { color: done ? "#fff" : "#F8836F" }
          ]}>{n}</Text>
        </View>
        <Text style={[styles.label, active && { color: "#F8836F", fontWeight: "700" }]}>{label}</Text>
      </View>
    );
  };

  return (
    <View style={styles.wrapper}>
      {dot(1, "Envío")}
      <View style={styles.line} />
      {dot(2, "Pago")}
      <View style={styles.line} />
      {dot(3, "Verificación")}
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", paddingHorizontal: 16, marginTop: 8 },
  step: { alignItems: "center" },
  circle: { width: 28, height: 28, borderRadius: 14, borderWidth: 2, borderColor: "#CFCFCF", alignItems: "center", justifyContent: "center", backgroundColor: "#fff" },
  circleText: { fontWeight: "700", color: "#CFCFCF" },
  label: { marginTop: 4, fontSize: 12, color: "#9B9B9B" },
  line: { height: 2, flex: 1, backgroundColor: "#EAEAEA", marginHorizontal: 8 },
});
