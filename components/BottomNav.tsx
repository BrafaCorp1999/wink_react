// components/BottomNav.tsx
import { View, TouchableOpacity, Text, StyleSheet } from "react-native";
import colors from "../theme/colors";

export default function BottomNav() {
  return (
    <View style={styles.container}>
      <TouchableOpacity style={styles.button}>
        <Text>Home</Text>
      </TouchableOpacity>
      <TouchableOpacity style={styles.button}>
        <Text>Favoritos</Text>
      </TouchableOpacity>
      <TouchableOpacity style={styles.button}>
        <Text>Perfil</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: "absolute",
    bottom: 24,
    left: 24,
    right: 24,
    flexDirection: "row",
    justifyContent: "space-around",
    backgroundColor: colors.pureWhite,
    borderRadius: 32,
    paddingVertical: 12,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  button: {
    alignItems: "center",
  },
});
