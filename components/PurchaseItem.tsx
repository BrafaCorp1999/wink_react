// components/PurchaseItem.tsx
import React from 'react';
import { View, Text, Image, StyleSheet } from 'react-native';

const PurchaseItem = ({ item }) => {
  return (
    <View style={styles.container}>
      <View style={styles.details}>
        <Text style={styles.time}>{item.date}</Text>
        <Text style={styles.name}>{item.name}</Text>
        <Text style={styles.address}>{item.address}</Text>
        <Text style={styles.price}>${item.price}</Text>
        <Text style={styles.status}>{item.status}</Text>
      </View>
      <Image source={{ uri: item.image }} style={styles.image} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    padding: 14,
    backgroundColor: '#fefefe',
    borderRadius: 10,
    marginBottom: 12,
    borderColor: '#eee',
    borderWidth: 1,
  },
  details: { flex: 1 },
  image: { width: 80, height: 80, borderRadius: 10, marginLeft: 10 },
  time: { fontSize: 12, color: '#888' },
  name: { fontSize: 14, fontWeight: '600' },
  address: { fontSize: 12, color: '#666' },
  price: { fontSize: 14, color: '#FF4D67', fontWeight: 'bold' },
  status: { fontSize: 12, color: '#FF4D67' },
});

export default PurchaseItem;
