import React from "react";
import { SafeAreaView, ScrollView, View, Text, StyleSheet, Image, TouchableOpacity, Dimensions } from "react-native";
import { useRouter } from "expo-router";
import colors from "../../theme/colors";

const { width } = Dimensions.get("window");
const H_PAD = 16, GUTTER = 12, CARD_W = (width - H_PAD * 2 - GUTTER) / 2;

const BRANDS = [
  { id: "1", title: "BROWNIE", slug: "brownie", img: require("../../assets/icons/brands/brownie_logo.png") },
  { id: "2", title: "NUDE PROJECT", slug: "nude-project", img: require("../../assets/icons/brands/nude.png") },
  { id: "3", title: "NOON", slug: "noon", img: require("../../assets/icons/brands/noon.png") },
  { id: "4", title: "SCALPERS", slug: "scalpers", img: require("../../assets/icons/brands/scalpers.png") },
  { id: "5", title: "THE-ARE", slug: "the-are", img: require("../../assets/icons/brands/the_are.png") },
  { id: "6", title: "YUXUS", slug: "yuxus", img: require("../../assets/icons/brands/yuxus.png") },
  { id: "7", title: "SCUFFERS", slug: "scuffers", img: require("../../assets/icons/brands/scuflers.png") },
  { id: "8", title: "RENATTA&GO", slug: "renatta-go", img: require("../../assets/icons/brands/renatta.png") },
];

export default function Stores() {
  const router = useRouter();

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#fff" }}>
      <View style={{ paddingHorizontal: H_PAD, paddingTop: 8 }}>
        <View style={styles.appbar}>
          <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}><Text style={{ fontSize: 18 }}>‹</Text></TouchableOpacity>
          <Text style={styles.appbarTitle}>Tiendas</Text>
          <View style={{ width: 40 }} />
        </View>
      </View>

      <ScrollView contentContainerStyle={{ padding: H_PAD, paddingBottom: 40 }} showsVerticalScrollIndicator={false}>
        <View style={styles.banner}>
          <Image source={require("../../assets/images/banners/banner1.png")} style={styles.bannerImg} resizeMode="cover" />
          <View style={styles.bannerOverlay} />
          <Text style={styles.bannerText}>Famous Brand</Text>
        </View>

        <View style={styles.grid}>
          {BRANDS.map((b) => (
            <TouchableOpacity
              key={b.id}
              style={[styles.card, styles.shadow]}
              activeOpacity={0.85}
              onPress={() => router.push(`/stores/${b.slug}?title=${encodeURIComponent(b.title)}`)}
            >
              <Image source={b.img} style={styles.logo} resizeMode="contain" />
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  appbar:{height:44,backgroundColor:"#fff",borderRadius:22,flexDirection:"row",alignItems:"center",justifyContent:"space-between",paddingHorizontal:8,shadowColor:"#000",shadowOpacity:0.08,shadowRadius:8,shadowOffset:{width:0,height:3},elevation:4},
  backBtn:{width:40,height:40,borderRadius:20,alignItems:"center",justifyContent:"center"},
  appbarTitle:{fontWeight:"700",color:colors.winkBlack},
  banner:{height:120,borderRadius:14,overflow:"hidden",marginBottom:16},
  bannerImg:{width:"100%",height:"100%"},
  bannerOverlay:{...StyleSheet.absoluteFillObject,backgroundColor:"rgba(0,0,0,0.25)"},
  bannerText:{position:"absolute",right:12,top:12,color:"#fff",fontWeight:"800",fontSize:16},
  grid:{flexDirection:"row",flexWrap:"wrap",justifyContent:"space-between"},
  card:{width:CARD_W,height:92,borderRadius:16,backgroundColor:"#fff",marginBottom:GUTTER,alignItems:"center",justifyContent:"center",borderWidth:1,borderColor:"rgba(0,0,0,0.06)"},
  logo:{width:CARD_W*0.7,height:40},
  shadow:{shadowColor:"#000",shadowOpacity:0.06,shadowRadius:10,shadowOffset:{width:0,height:4},elevation:3},
});
