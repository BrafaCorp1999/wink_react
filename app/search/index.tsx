import React, { useState } from "react";
import { SafeAreaView, View, Text, StyleSheet, TextInput, ImageBackground, TouchableOpacity, Dimensions } from "react-native";
import { useRouter } from "expo-router";
import colors from "../../theme/colors";

const { width } = Dimensions.get("window");
const H_PAD = 16, GUTTER = 12, CARD_W = (width - H_PAD*2 - GUTTER)/2, CARD_H = 150;

const TILES = [
  { id:"t1", title:"Nuevos Productos", img: require("../../assets/images/products/vestido2.png") },
  { id:"t2", title:"Marcas famosas",   img: require("../../assets/images/products/vestido.png") },
  { id:"t3", title:"Vestidos",         img: require("../../assets/images/products/model.png") },
  { id:"t4", title:"Deporte",          img: require("../../assets/images/products/vestido-midi.png") },
//   { id:"t5", title:"Rebajas",          img: require("../../assets/images/search/tile5.png") },
//   { id:"t6", title:"Accesorios",       img: require("../../assets/images/search/tile6.png") },
];

export default function SearchOverlay(){
  const router = useRouter();
  const [showPromo,setShowPromo] = useState(false);

  return (
    <SafeAreaView style={{ flex:1, backgroundColor:"#fff" }}>
      {/* AppBar flotante */}
      <View style={{ paddingHorizontal:H_PAD, paddingTop:8 }}>
        <View style={styles.appbar}>
          <TouchableOpacity onPress={()=>router.back()} style={styles.backBtn}><Text style={{fontSize:18}}>‹</Text></TouchableOpacity>
          <View style={styles.searchBox}>
            <TextInput placeholder="Buscar..." placeholderTextColor="#A0A0A0" style={{flex:1,color:colors.winkBlack}} autoFocus />
          </View>
          <TouchableOpacity style={styles.filterBtn}><Text style={{color:"#fff",fontWeight:"700"}}>⚙︎</Text></TouchableOpacity>
        </View>
      </View>

      {/* Grid 2x3 */}
      <View style={{ paddingHorizontal:H_PAD, paddingTop:12 }}>
        <View style={styles.grid}>
          {TILES.map(t => (
            <TouchableOpacity key={t.id} activeOpacity={0.9} onPress={()=>setShowPromo(true)}>
              <ImageBackground source={t.img} style={[styles.tile,{width:CARD_W,height:CARD_H}]} imageStyle={{ borderRadius:14 }}>
                <View style={styles.tileShade} />
                <Text style={styles.tileTitle}>{t.title}</Text>
              </ImageBackground>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      {/* Promo overlay (segundo mock) */}
      {showPromo && (
        <View style={styles.promoWrap}>
          <View style={styles.promoCard}>
            <TouchableOpacity style={styles.promoClose} onPress={()=>setShowPromo(false)}>
              <Text style={{fontWeight:"800"}}>✕</Text>
            </TouchableOpacity>

            <ImageBackground source={require("../../assets/images/banners/banner2.png")} style={{width:180,height:180}} imageStyle={{borderRadius:10}} />
            <View style={{ marginLeft:16, flex:1 }}>
              <Text style={{ fontSize:28, fontWeight:"900" }}>70 %{"\n"}OFF</Text>
              <Text style={{ marginTop:8, fontWeight:"700" }}>Venta Nocturna</Text>
              <Text style={{ marginTop:4, fontSize:12, color:"#666" }}>Todos los productos{"\n"}25–31 Diciembre</Text>
            </View>
          </View>
        </View>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  appbar:{ height:44, backgroundColor:"#fff", borderRadius:22, flexDirection:"row", alignItems:"center", paddingHorizontal:8, shadowColor:"#000", shadowOpacity:0.08, shadowRadius:8, shadowOffset:{width:0,height:3}, elevation:4 },
  backBtn:{ width:40, height:40, borderRadius:20, alignItems:"center", justifyContent:"center" },
  searchBox:{ flex:1, height:36, backgroundColor:"#F2F2F2", borderRadius:18, paddingHorizontal:12, justifyContent:"center" },
  filterBtn:{ width:36, height:36, borderRadius:18, alignItems:"center", justifyContent:"center", backgroundColor:colors.officialPink, marginLeft:8 },

  grid:{ flexDirection:"row", flexWrap:"wrap", justifyContent:"space-between" },
  tile:{ marginBottom:GUTTER, justifyContent:"flex-end" },
  tileShade:{ ...StyleSheet.absoluteFillObject, backgroundColor:"rgba(0,0,0,0.25)", borderRadius:14 },
  tileTitle:{ color:"#fff", fontWeight:"800", fontSize:16, padding:12 },

  promoWrap:{ position:"absolute", left:0, right:0, top:0, bottom:0, backgroundColor:"rgba(0,0,0,0.25)", alignItems:"center", justifyContent:"center" },
  promoCard:{ width: width*0.78, backgroundColor:"#fff", borderRadius:14, padding:14, flexDirection:"row", alignItems:"center", shadowColor:"#000", shadowOpacity:0.15, shadowRadius:14, shadowOffset:{width:0,height:6}, elevation:8 },
  promoClose:{ position:"absolute", right:10, top:10, zIndex:2 },
});
