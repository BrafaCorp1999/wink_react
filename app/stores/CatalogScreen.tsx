// CatalogScreen.tsx
import React from "react";
import { View, Text, FlatList, Image, TouchableOpacity, StyleSheet } from "react-native";
import { useLocalSearchParams } from "expo-router";

const products = [
  { id: "1", name: "Jeans", price: "€39.90", oldPrice: "€45.00", image: require("../../assets/images/products/product1.png") },
  { id: "2", name: "Jeans", price: "€40.00", oldPrice: "€48.00", image: require("../../assets/images/products/product2.png") },
  { id: "3", name: "Abrigo", price: "€60.00", oldPrice: "€75.00", image: require("../../assets/images/products/product3.png") },
  { id: "4", name: "Chaqueta", price: "€58.00", oldPrice: "€70.00", image: require("../../assets/images/products/product4.png") },
  { id: "5", name: "Camisa", price: "€30.00", oldPrice: "€40.00", image: require("../../assets/images/products/product5.png") },
  { id: "6", name: "Vestido", price: "€50.00", oldPrice: "€65.00", image: require("../../assets/images/products/product6.png") },
];

export default function CatalogScreen() {
  const { brand } = useLocalSearchParams();

  return (
    <View style={styles.container}>
      <Text style={styles.header}>{brand}</Text>

      <FlatList
        data={products}
        keyExtractor={(item) => item.id}
        numColumns={2}
        columnWrapperStyle={{ justifyContent: "space-between" }}
        renderItem={({ item }) => (
          <TouchableOpacity style={styles.card}>
            <Image source={item.image} style={styles.productImage} resizeMode="cover" />
            <Text style={styles.productName}>{item.name}</Text>
            <Text style={styles.price}>{item.price}</Text>
            <Text style={styles.oldPrice}>{item.oldPrice}</Text>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    paddingHorizontal: 16,
    paddingTop: 16,
  },
  header: {
    fontSize: 22,
    fontWeight: "700",
    textAlign: "center",
    marginBottom: 12,
    color: "#000",
  },
  card: {
    width: "48%",
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 8,
    marginBottom: 16,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
    elevation: 3,
  },
  productImage: {
    width: "100%",
    height: 160,
    borderRadius: 10,
  },
  productName: {
    marginTop: 6,
    fontSize: 14,
    fontWeight: "500",
    color: "#333",
  },
  price: {
    fontSize: 14,
    fontWeight: "700",
    color: "red",
  },
  oldPrice: {
    fontSize: 12,
    textDecorationLine: "line-through",
    color: "#999",
  },
});
