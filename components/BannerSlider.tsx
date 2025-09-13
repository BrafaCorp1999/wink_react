import { FlatList, Image, StyleSheet, View, Dimensions } from "react-native";

const { width } = Dimensions.get("window");

const banners = [
  require("../assets/images/banners/banner1.png"), // 🔄 reemplaza con tus imágenes
  require("../assets/images/banners/banner2.png"),
  //require("../assets/images/banners/banner3.png"),
];

export default function BannerSlider() {
  return (
    <FlatList
      data={banners}
      horizontal
      pagingEnabled
      showsHorizontalScrollIndicator={false}
      renderItem={({ item }) => (
        <View style={styles.slide}>
          <Image source={item} style={styles.image} />
        </View>
      )}
      keyExtractor={(_, i) => i.toString()}
    />
  );
}

const styles = StyleSheet.create({
  slide: {
    width: width * 0.85,
    height: 160,
    marginHorizontal: 8,
    borderRadius: 16,
    overflow: "hidden",
  },
  image: {
    width: "100%",
    height: "100%",
    resizeMode: "cover",
  },
});
