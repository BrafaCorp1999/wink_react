// components/TabFilter.tsx
import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

const tabs = ['Aún no pagado', 'Empacado', 'Finalizado', 'Cancelado'];

const TabFilter = ({ active, onChange }) => {
  return (
    <View style={styles.container}>
      {tabs.map((tab) => (
        <TouchableOpacity key={tab} onPress={() => onChange(tab)} style={[styles.tab, active === tab && styles.activeTab]}>
          <Text style={[styles.tabText, active === tab && styles.activeText]}>{tab}</Text>
        </TouchableOpacity>
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flexDirection: 'row', marginBottom: 10 },
  tab: {
    paddingHorizontal: 15,
    paddingVertical: 6,
    borderRadius: 20,
    backgroundColor: '#f0f0f0',
    marginRight: 8,
  },
  activeTab: { backgroundColor: '#FF4D67' },
  tabText: { fontSize: 14, color: '#333' },
  activeText: { color: '#fff' },
});

export default TabFilter;
