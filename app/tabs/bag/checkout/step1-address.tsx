import React, { useState } from "react";
import { SafeAreaView, View, Text, StyleSheet, TextInput, ScrollView, TouchableOpacity } from "react-native";
import { useRouter } from "expo-router";
import Stepper from "./Stepper";

export default function Step1Address() {
  const router = useRouter();
  const [data, setData] = useState({ name:"", last:"", addr:"", state:"", city:"", zip:"", phone:"", notes:"" });

  const goNext = () => router.push("/tabs/bag/checkout/step1-map");

  const Field = ({ placeholder, value, onChangeText, keyboardType }: any) => (
    <TextInput
      placeholder={placeholder}
      placeholderTextColor="#A0A0A0"
      value={value}
      onChangeText={onChangeText}
      style={styles.input}
      keyboardType={keyboardType}
    />
  );

  return (
    <SafeAreaView style={{ flex:1, backgroundColor:"#fff" }}>
      <AppBar onBack={() => router.back()} />
      <Stepper step={1} />
      <ScrollView contentContainerStyle={{ padding:16, paddingBottom:94 }}>
        <Text style={styles.title}>Ingresa tu dirección</Text>
        <Field placeholder="Primer nombre" value={data.name} onChangeText={(v:string)=>setData({...data,name:v})} />
        <Field placeholder="Apellido" value={data.last} onChangeText={(v:string)=>setData({...data,last:v})} />
        <Field placeholder="Dirección" value={data.addr} onChangeText={(v:string)=>setData({...data,addr:v})} />
        <Field placeholder="Estado / Provincia" value={data.state} onChangeText={(v:string)=>setData({...data,state:v})} />
        <Field placeholder="Ciudad / Distrito" value={data.city} onChangeText={(v:string)=>setData({...data,city:v})} />
        <Field placeholder="Código postal" value={data.zip} onChangeText={(v:string)=>setData({...data,zip:v})} keyboardType="numeric" />
        <Field placeholder="Teléfono" value={data.phone} onChangeText={(v:string)=>setData({...data,phone:v})} keyboardType="phone-pad" />
        <TextInput placeholder="Notas" placeholderTextColor="#A0A0A0" value={data.notes} onChangeText={(v)=>setData({...data,notes:v})} style={[styles.input,{height:80,textAlignVertical:"top"}]} multiline />
        <TouchableOpacity style={styles.primary} onPress={goNext}>
          <Text style={styles.primaryText}>Guardar</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

function AppBar({ title="Orden", onBack }: { title?:string; onBack:()=>void }) {
  return (
    <View style={{ paddingHorizontal: 16, paddingTop: 8 }}>
      <View style={{
        height: 44, backgroundColor:"#fff", borderRadius: 22,
        flexDirection:"row", alignItems:"center", justifyContent:"space-between",
        paddingHorizontal:8, shadowColor:"#000", shadowOpacity:0.08, shadowRadius:8, shadowOffset:{width:0,height:3}, elevation:4
      }}>
        <Text onPress={onBack} style={{ width:40, textAlign:"center", fontSize:18 }}>‹</Text>
        <Text style={{ fontWeight:"700", color:"#222" }}>{title}</Text>
        <View style={{ width:40 }} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  title:{ textAlign:"center", marginBottom:10, marginTop:12, color:"#222", fontWeight:"700" },
  input:{ height:44, borderBottomWidth:1, borderBottomColor:"#DDD", marginBottom:14, color:"#222" },
  primary:{ backgroundColor:"#F8836F", paddingVertical:14, borderRadius:10, alignItems:"center", marginTop:8 },
  primaryText:{ color:"#fff", fontWeight:"800" },
});
