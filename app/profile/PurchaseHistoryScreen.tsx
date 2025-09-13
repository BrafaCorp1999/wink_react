// screens/PurchaseHistoryScreen.tsx
import React, { useState } from 'react';
import { View, Text, StyleSheet, FlatList } from 'react-native';
import TabFilter from '../../components/TabFilter';
import PurchaseItem from '../../components/PurchaseItem';
import { purchases } from '../../components/data';

const PurchaseHistoryScreen = () => {
  const [activeTab, setActiveTab] = useState('Finalizado');

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Historial de compra</Text>
      <TabFilter active={activeTab} onChange={setActiveTab} />

      <FlatList
        data={purchases}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => <PurchaseItem item={item} />}
        contentContainerStyle={{ paddingBottom: 20 }}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff', padding: 20 },
  header: { fontSize: 18, fontWeight: '600', marginBottom: 10 },
});

export default PurchaseHistoryScreen;
