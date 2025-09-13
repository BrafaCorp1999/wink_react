// app/tabs/profile/purchase-history.tsx
import React, { useState } from 'react';
import {
  SafeAreaView,
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  ScrollView,
} from 'react-native';
import { useRouter } from 'expo-router';

const BRAND = '#F8836F';

type OrderItem = {
  id: string;
  when: 'today' | 'yesterday';
  time: string;                 // "12:10 AM"
  address: string;              // dirección
  shop: string;                 // tienda
  productName: string;
  variant?: string;             // color/talla
  qty: number;
  price: string;                // "€ 40.00"
  image: any;                   // require(...)
  statusDot?: 'green' | 'red' | 'orange';
};

const TODAY: OrderItem[] = [
  {
    id: 'o1',
    when: 'today',
    time: '12:10 AM',
    address: 'Calle Gran Vía, 28, 6ºB, 28013 Madrid',
    shop: 'NudeProject',
    productName: 'Antelope',
    variant: '(1 item)',
    qty: 1,
    price: '€ 40.00',
    image: require('../../assets/images/products/product1.png'),
    statusDot: 'green',
  },
];

const YESTERDAY: OrderItem[] = [
  {
    id: 'o2',
    when: 'yesterday',
    time: '03:12 AM',
    address: 'Calle Gran Vía, 28, 6ºB, 28013 Madrid',
    shop: 'Expand',
    productName: 'Safiya Printing Dress',
    variant: '(1 item)',
    qty: 1,
    price: '€ 19.90',
    image: require('../../assets/images/products/product2.png'),
    statusDot: 'red',
  },
  {
    id: 'o3',
    when: 'yesterday',
    time: '03:12 AM',
    address: 'Calle Gran Vía, 28, 6ºB, 28013 Madrid',
    shop: 'Hush Puppies',
    productName: 'Armory',
    variant: '(1 item)',
    qty: 1,
    price: '€ 324.99',
    image: require('../../assets/images/products/product3.png'),
    statusDot: 'red',
  },
];

const TABS = ['Aún no pagado', 'Empacado', 'Finalizado', 'Cancelar'] as const;
type TabKey = typeof TABS[number];

export default function PurchaseHistory() {
  const router = useRouter();
  const [active, setActive] = useState<TabKey>('Finalizado');

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#fff' }}>
      {/* AppBar flotante */}
      <View style={{ paddingHorizontal: 16, paddingTop: 8 }}>
        <View style={styles.appbar}>
          <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
            <Text style={{ fontSize: 18 }}>‹</Text>
          </TouchableOpacity>
          <Text style={styles.appbarTitle}>Historial de compra</Text>
          <View style={{ width: 40 }} />
        </View>
      </View>

      {/* Tabs de estado */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.tabsWrap}
      >
        {TABS.map((t) => {
          const selected = t === active;
          return (
            <TouchableOpacity
              key={t}
              onPress={() => setActive(t)}
              style={styles.tabBtn}
            >
              <Text style={[styles.tabText, selected && styles.tabTextActive]}>{t}</Text>
              <View style={[styles.tabUnderline, selected && { backgroundColor: BRAND }]} />
            </TouchableOpacity>
          );
        })}
      </ScrollView>

      {/* Contenido */}
      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={{ paddingHorizontal: 16, paddingBottom: 40 }}
        showsVerticalScrollIndicator={false}
      >
        {/* Solo muestro lista si el tab es "Finalizado" como en tu mock */}
        {active === 'Finalizado' && (
          <>
            {/* TODAY */}
            <Text style={styles.sectionHeader}>TODAY, {TODAY[0]?.time}</Text>
            {TODAY.map((o) => <OrderRow key={o.id} item={o} />)}

            {/* AYER */}
            <Text style={[styles.sectionHeader, { marginTop: 16 }]}>
              AYER, {YESTERDAY[0]?.time}
            </Text>
            {YESTERDAY.map((o) => <OrderRow key={o.id} item={o} />)}
          </>
        )}

        {/* Otros tabs (placeholder) */}
        {active !== 'Finalizado' && (
          <View style={{ padding: 16 }}>
            <Text style={{ color: '#777' }}>Sin registros en “{active}”.</Text>
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

function OrderRow({ item }: { item: OrderItem }) {
  return (
    <View style={styles.row}>
      {/* Columna izquierda: datos */}
      <View style={{ flex: 1 }}>
        {/* Dirección */}
        <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 6 }}>
          <View style={[styles.dot, { backgroundColor: '#4CAF50' }]} />
          <Text style={styles.address}>{item.address}</Text>
        </View>

        {/* Tienda + nombre producto */}
        <View style={{ marginBottom: 6 }}>
          <Text style={styles.shop}>{item.shop}</Text>
          <Text style={styles.productName}>{item.productName}</Text>
        </View>

        {/* “Pedir de nuevo” */}
        <TouchableOpacity onPress={() => { /* acción futura */ }}>
          <Text style={styles.reorder}>PEDIR DE NUEVO</Text>
        </TouchableOpacity>
      </View>

      {/* Columna derecha: imagen, qty, precio */}
      <View style={{ width: 92, alignItems: 'flex-end' }}>
        <Image source={item.image} style={styles.thumb} resizeMode="cover" />

        <View style={styles.qtyChip}>
          <Text style={styles.qtyText}>{item.variant ?? `(${item.qty} item)`}</Text>
        </View>

        <Text style={styles.price}>{item.price}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  appbar: {
    height: 44,
    backgroundColor: '#fff',
    borderRadius: 22,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 8,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 3 },
    elevation: 4,
    marginBottom: 8,
  },
  backBtn: {
    width: 40, height: 40, borderRadius: 20,
    alignItems: 'center', justifyContent: 'center',
  },
  appbarTitle: { fontWeight: '700', color: '#1F1F1F' },

  tabsWrap: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    alignItems: 'center',
    gap: 12,
  },
  tabBtn: { alignItems: 'center', paddingHorizontal: 10 },
  tabText: { color: '#777' },
  tabTextActive: { color: BRAND, fontWeight: '700' },
  tabUnderline: {
    marginTop: 6,
    height: 3,
    width: 60,
    backgroundColor: 'transparent',
    borderRadius: 2,
  },

  sectionHeader: {
    color: '#9A9A9A',
    fontSize: 12,
    marginTop: 6,
    marginBottom: 6,
  },

  row: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 12,
    borderWidth: 1,
    borderColor: 'rgba(0,0,0,0.06)',
    marginBottom: 12,
    shadowColor: '#000',
    shadowOpacity: 0.04,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 3 },
    elevation: 2,
  },
  dot: {
    width: 8, height: 8, borderRadius: 4, marginRight: 8,
  },
  address: { color: '#666', fontSize: 12, flex: 1, flexWrap: 'wrap' },
  shop: { fontWeight: '700', color: '#1F1F1F' },
  productName: { color: '#9A9A9A', fontSize: 12 },

  reorder: { color: BRAND, fontWeight: '700', marginTop: 6 },

  thumb: {
    width: 84,
    height: 84,
    borderRadius: 8,
    backgroundColor: '#F2F2F2',
  },
  qtyChip: {
    alignSelf: 'flex-end',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#EEE',
    marginTop: 6,
  },
  qtyText: { fontSize: 11, color: '#777' },
  price: { marginTop: 6, fontWeight: '800', color: '#1F1F1F' },
});
