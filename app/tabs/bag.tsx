import { router } from "expo-router";
import React, { useMemo, useState } from "react";
import {
  SafeAreaView, ScrollView, View, Text, StyleSheet, Image,
  TouchableOpacity, TextInput, Alert
} from "react-native";

const BRAND = "#F8836F";

type CartItem = {
  id: string;
  image: any;
  brand: string;
  name: string;
  color: string;
  size: string;           // talla seleccionada
  qty: number;
  price: number;          // precio actual
  oldPrice?: number;      // precio tachado
  sizes: string[];        // tallas disponibles
};

const INITIAL: CartItem[] = [
  { id: "1", image: require("../../assets/images/products/product1.png"), brand:"Donatello", name:"Cream elegant", color:"Rojo", size:"M", qty:1, price:38.90, oldPrice:42.00, sizes:["S","M","L","XL"] },
  { id: "2", image: require("../../assets/images/products/product2.png"), brand:"The-Are",    name:"Sport Shoes",  color:"Azul", size:"L", qty:2, price:38.90, oldPrice:42.00, sizes:["S","M","L","XL"] },
  { id: "3", image: require("../../assets/images/products/product3.png"), brand:"Donatello", name:"Cream elegant", color:"Rosa", size:"S", qty:1, price:38.90, oldPrice:42.00, sizes:["S","M","L","XL"] },
  { id: "4", image: require("../../assets/images/products/product4.png"), brand:"The-Are", name:"Bag",           color:"Durazno", size:"M", qty:1, price:38.90, oldPrice:42.00, sizes:["S","M","L","XL"] },
  { id: "5", image: require("../../assets/images/products/product5.png"), brand:"Donatello", name:"Bag",           color:"Durazno", size:"M", qty:1, price:38.90, oldPrice:42.00, sizes:["S","M","L","XL"] },
];

export default function Bag() {
  const [items, setItems] = useState<CartItem[]>(INITIAL);
  const [voucher, setVoucher] = useState("");

  const subtotal = useMemo(() => items.reduce((acc, it) => acc + it.price * it.qty, 0), [items]);
  const shipping = 0; // Gratis (demo)
  const total = subtotal + shipping;

  const setQty = (id: string, q: number) => {
    setItems((prev) => prev.map(it => it.id === id ? { ...it, qty: q } : it));
  };
  const setSize = (id: string, s: string) => {
    setItems((prev) => prev.map(it => it.id === id ? { ...it, size: s } : it));
  };
  const removeItem = (id: string) => {
    setItems((prev) => prev.filter(it => it.id !== id));
  };
  const applyVoucher = () => {
    if (!voucher.trim()) return;
    Alert.alert("Voucher", `Aplicado: ${voucher} (demo)`);
  };
  const checkout = () => {
    Alert.alert("Checkout", "Continuar al pago (demo)");
  };

  return (
    <SafeAreaView style={{ flex:1, backgroundColor:"#fff" }}>
      <ScrollView contentContainerStyle={{ padding: 16, paddingBottom: 98 }}>
        {items.map((it) => (
          <View key={it.id} style={styles.row}>
            {/* izquierda: imagen */}
            <Image source={it.image} style={styles.thumb} resizeMode="cover" />

            {/* centro: texto + selects */}
            <View style={{ flex:1, paddingRight: 6 }}>
              <Text style={styles.brand}>{it.brand}</Text>
              <Text style={styles.name}>{it.name}</Text>

              {/* precio actual + tachado */}
              <View style={{ flexDirection:"row", alignItems:"center", gap: 8, marginTop: 4 }}>
                <Text style={styles.price}>{formatEUR(it.price)}</Text>
                {it.oldPrice && <Text style={styles.oldPrice}>{formatEUR(it.oldPrice)}</Text>}
              </View>

              {/* selectores: talla y cantidad */}
              <View style={styles.selectorRow}>
                <Selector label="Tamaño" value={it.size} options={it.sizes} onChange={(v)=>setSize(it.id, v)} />
                <Selector label="Cantidad" value={String(it.qty)} options={["1","2","3","4"]} onChange={(v)=>setQty(it.id, Number(v))} />
              </View>
            </View>

            {/* derecha: trash */}
            <TouchableOpacity onPress={() => removeItem(it.id)} style={styles.trashBtn}>
              <Text style={{ fontSize:18, color:"#999" }}>🗑️</Text>
            </TouchableOpacity>
          </View>
        ))}

        {/* Voucher */}
        <View style={styles.voucherRow}>
          <TextInput
            value={voucher}
            onChangeText={setVoucher}
            placeholder="Voucher/gift card"
            placeholderTextColor="#A0A0A0"
            style={styles.voucherInput}
          />
          <TouchableOpacity style={styles.enterBtn} onPress={applyVoucher}>
            <Text style={{ color:"#fff", fontWeight:"800" }}>ENTER</Text>
          </TouchableOpacity>
        </View>

        {/* Resumen */}
        <View style={styles.summary}>
          <SummaryRow label={`Sub total  (${items.length} product${items.length>1?'s':''})`} value={formatEUR(subtotal)} />
          <SummaryRow label="Envío" value="Gratis" />
        </View>

        <View style={styles.totalRow}>
          <Text style={{ fontWeight:"700", color:"#222" }}>Total</Text>
          <Text style={{ fontWeight:"800", color:"#222" }}>{formatEUR(total)}</Text>
        </View>

        {/* Checkout */}
        <TouchableOpacity style={styles.checkout} onPress={() => router.push("/tabs/bag/checkout/step1-shipping")}>
  <Text style={{ color:"#fff", fontWeight:"800" }}>CHECKOUT</Text>
</TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

function Selector({
  label, value, options, onChange,
}: { label: string; value: string; options: string[]; onChange: (v:string)=>void }) {
  return (
    <View style={styles.selector}>
      <Text style={styles.selectorLabel}>{label}</Text>
      <View style={styles.selectorBox}>
        <Text style={styles.selectorValue}>{value}</Text>
        {/* mini menú simple: al tocar, cicla por opciones (demo) */}
        <TouchableOpacity
          onPress={() => {
            const idx = Math.max(0, options.indexOf(value));
            onChange(options[(idx + 1) % options.length]);
          }}
          style={styles.selectorBtn}
        >
          <Text style={{ fontSize: 12, color: "#555" }}>▼</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

function SummaryRow({ label, value }: { label: string; value: string }) {
  return (
    <View style={styles.summaryRow}>
      <Text style={{ color:"#777" }}>{label}</Text>
      <Text style={{ color:"#222", fontWeight:"700" }}>{value}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection:"row", alignItems:"flex-start",
    borderBottomWidth: 1, borderBottomColor:"#eee",
    paddingVertical: 12,
  },
  thumb: { width: 52, height: 72, borderRadius: 6, backgroundColor:"#F4F4F4", marginRight: 12 },
  brand: { fontWeight:"700", color:"#222" },
  name: { color:"#999", marginTop: 2 },
  price: { color: BRAND, fontWeight:"800" },
  oldPrice: { color:"#9B9B9B", textDecorationLine:"line-through" },

  selectorRow: { flexDirection:"row", gap: 10, marginTop: 8 },
  selector: { backgroundColor:"#F5F5F5", borderRadius: 6, padding: 6 },
  selectorLabel: { fontSize:10, color:"#666", marginBottom: 4 },
  selectorBox: { flexDirection:"row", alignItems:"center", gap:8 },
  selectorValue: { fontWeight:"700", color:"#222" },
  selectorBtn: { paddingHorizontal:6, paddingVertical:2, borderRadius:4, backgroundColor:"#EDEDED" },

  trashBtn: { padding: 6 },

  voucherRow: { flexDirection:"row", alignItems:"center", gap: 8, marginTop: 12 },
  voucherInput: { flex:1, height: 36, backgroundColor:"#EFEFEF", borderRadius: 4, paddingHorizontal: 10, color:"#222" },
  enterBtn: { backgroundColor:"#888", paddingHorizontal: 14, height: 36, borderRadius: 4, alignItems:"center", justifyContent:"center" },

  summary: { marginTop: 12, paddingVertical: 8, borderTopWidth:1, borderTopColor:"#eee" },
  summaryRow: { flexDirection:"row", justifyContent:"space-between", paddingVertical: 6 },

  totalRow: { flexDirection:"row", justifyContent:"space-between", paddingVertical: 10, borderTopWidth:1, borderTopColor:"#eee" },

  checkout: {
    marginTop: 8, backgroundColor: BRAND,
    paddingVertical: 16, borderRadius: 8, alignItems:"center",
  },
});

function formatEUR(n: number) {
  return `€ ${n.toFixed(2)}`;
}
