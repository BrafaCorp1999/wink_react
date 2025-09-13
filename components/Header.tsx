import { View, Text, Image, StyleSheet } from "react-native";

export default function Header() {
  return (
    <View style={styles.container}>
      <Image
        source={require("../assets/images/content/user.png")} // 🔄 reemplaza con tu imagen
        style={styles.avatar}
      />
      <View>
        <Text style={styles.welcome}>Bienvenido, Bryan!</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    padding: 16,
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    marginRight: 12,
  },
  welcome: {
    fontSize: 14,
    fontWeight: "500",
    color: "#333",
  },
});
