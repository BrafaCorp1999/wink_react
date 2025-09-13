// components/Categories.tsx
import { View, Text, FlatList, Image, StyleSheet, Dimensions } from "react-native";
import colors from "../theme/colors";

const categoriesData = [
  { id: "1", title: "Tops", image: require("../assets/images/categories/cat1.png") },
  { id: "2", title: "Vestidos", image: require("../assets/images/categories/cat2.png")},
  { id: "3", title: "Zapatos", image: require("../assets/images/categories/cat3.png")},
];

const screenWidth = Dimensions.get("window").width;
const padding = 16;

export default function Categories() {
  return (
    <FlatList
      data={categoriesData}
      keyExtractor={(item) => item.id}
      contentContainerStyle={{ paddingHorizontal: padding, paddingBottom: 32 }}
      renderItem={({ item }) => (
        <View style={styles.card}>
          <Image source={item.image} style={styles.image} />
          <Text style={styles.title}>{item.title}</Text>
        </View>
      )}
      showsVerticalScrollIndicator={false}
    />
  );
}

const styles = StyleSheet.create({
  card: {
    width: screenWidth - padding * 2, // ancho completo menos padding
    borderRadius: 16,
    marginBottom: 16,
    overflow: "hidden",
    backgroundColor: colors.pureWhite,
    elevation: 4, // sombra android
    shadowColor: "#000", // sombra ios
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },
  image: {
    width: "100%",
    height: 130,
    resizeMode: "cover",
  },
  title: {
    fontSize: 16,
    fontWeight: "bold",
    color: colors.winkBlack,
    padding: 12,
  },
});
