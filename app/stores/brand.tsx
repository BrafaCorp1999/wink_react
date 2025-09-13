import React, { useMemo, useState } from "react";
import { SafeAreaView, ScrollView, View, Text, StyleSheet, Image, TouchableOpacity, Dimensions } from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import colors from "../../theme/colors";

const { width } = Dimensions.get("window");
const H_PAD=16, GUTTER=12, CARD_W=(width - H_PAD*2 - GUTTER)/2;

type Product={ id:string; image:any; name:string; size:string; price:string; oldPrice?:string };

const PRODUCTS: Product[] = [
  { id:"p1", image: require("../../assets/images/products/product1.png"), name:"Jeans", size:"M · S", price:"€ 38.90", oldPrice:"€ 45.00" },
  { id:"p2", image: require("../../assets/images/products/product2.png"), name:"Jeans", size:"M · S", price:"€ 40.00", oldPrice:"€ 46.00" },
  { id:"p3", image: require("../../assets/images/products/product3.png"), name:"Jeans", size:"M · S", price:"€ 38.90", oldPrice:"€ 45.00" },
  { id:"p4", image: require("../../assets/images/products/product4.png"), name:"Jeans", size:"M · S", price:"€ 40.00", oldPrice:"€ 46.00" },
  { id:"p5", image: require("../../assets/images/products/product5.png"), name:"Jeans", size:"M · S", price:"€ 38.90", oldPrice:"€ 45.00" },
  { id:"p6", image: require("../../assets/images/products/product6.png"), name:"Jeans", size:"M · S", price:"€ 40.00", oldPrice:"€ 46.00" },
];

export default function BrandProducts(){
  const router=useRouter();
  const { title } = useLocalSearchParams<{ title?:string }>();
  const brandTitle=(title? decodeURIComponent(title):"BRAND").toUpperCase();
  const products=useMemo(()=>PRODUCTS,[]);
  const [favorites,setFavorites]=useState<Record<string,boolean>>({});

  const toggleFav=(id:string)=>setFavorites(p=>({ ...p,[id]:!p[id]}));

  return(
    <SafeAreaView style={{flex:1,backgroundColor:"#fff"}}>
      <View style={{paddingHorizontal:H_PAD,paddingTop:8}}>
        <View style={styles.appbar}>
          <TouchableOpacity onPress={()=>router.back()} style={styles.backBtn}>
            <Ionicons name="chevron-back" size={22} color={colors.winkBlack}/>
          </TouchableOpacity>
          <Text style={styles.appbarTitle}>{brandTitle}</Text>
          <View style={{width:40}}/>
        </View>
      </View>

      <ScrollView contentContainerStyle={{paddingHorizontal:H_PAD,paddingBottom:40}} showsVerticalScrollIndicator={false}>
        {/* toolbar */}
        <View style={styles.toolbar}>
          <ToolButton icon="swap-vertical-outline" label="Sort" onPress={()=>{}}/>
          <View style={styles.toolDivider}/>
          <ToolButton icon="funnel-outline" label="Filtro" onPress={()=>{}}/>
          <View style={styles.toolDivider}/>
          <ToolButton icon="grid-outline" label="Vista" onPress={()=>{}}/>
        </View>

        <Text style={styles.countText}>1244 items encontrados</Text>

        <View style={styles.grid}>
          {products.map(p=>{
            const fav=!!favorites[p.id];
            return(
              <View key={p.id} style={[styles.card,styles.shadow]}>
                <Image source={p.image} style={styles.productImg} resizeMode="cover"/>
                <View style={styles.cardBody}>
                  <View style={{flex:1}}>
                    <Text style={styles.name}>{p.name}</Text>
                    <Text style={styles.size}>{p.size}</Text>
                    <View style={{flexDirection:"row",alignItems:"center",gap:8,marginTop:4}}>
                      <Text style={styles.price}>{p.price}</Text>
                      {p.oldPrice && <Text style={styles.oldPrice}>{p.oldPrice}</Text>}
                    </View>
                  </View>
                  <TouchableOpacity style={styles.heartBtn} onPress={()=>toggleFav(p.id)}>
                    <Ionicons name={fav? "heart":"heart-outline"} size={18} color={fav? colors.officialPink:"#C9C9C9"}/>
                  </TouchableOpacity>
                </View>
              </View>
            )
          })}
        </View>
      </ScrollView>
    </SafeAreaView>
  )
}

function ToolButton({icon,label,onPress}:{icon:keyof typeof Ionicons.glyphMap;label:string;onPress:()=>void;}){
  return(
    <TouchableOpacity style={styles.toolBtn} onPress={onPress}>
      <Ionicons name={icon} size={18} color={colors.winkBlack}/>
      <Text style={styles.toolLabel}>{label}</Text>
    </TouchableOpacity>
  )
}

const styles = StyleSheet.create({
  appbar:{height:44,backgroundColor:"#fff",borderRadius:22,flexDirection:"row",alignItems:"center",justifyContent:"space-between",paddingHorizontal:8,shadowColor:"#000",shadowOpacity:0.08,shadowRadius:8,shadowOffset:{width:0,height:3},elevation:4,marginBottom:10},
  backBtn:{width:40,height:40,borderRadius:20,alignItems:"center",justifyContent:"center"},
  appbarTitle:{fontWeight:"800",letterSpacing:1,fontSize:18,color:colors.winkBlack},

  toolbar:{flexDirection:"row",alignItems:"center",backgroundColor:"#fff",borderRadius:12,paddingVertical:10,justifyContent:"space-around",marginBottom:10,shadowColor:"#000",shadowOpacity:0.05,shadowRadius:6,shadowOffset:{width:0,height:3},elevation:2},
  toolBtn:{flexDirection:"row",alignItems:"center",gap:6,paddingHorizontal:12},
  toolLabel:{color:colors.winkBlack,fontWeight:"600"},
  toolDivider:{width:1,height:20,backgroundColor:"#E9E9E9"},

  countText:{textAlign:"center",color:"#9A9A9A",fontSize:12,marginBottom:8},

  grid:{flexDirection:"row",flexWrap:"wrap",justifyContent:"space-between"},
  card:{width:CARD_W,borderRadius:12,backgroundColor:"#fff",marginBottom:GUTTER,borderWidth:1,borderColor:"rgba(0,0,0,0.08)",overflow:"hidden"},
  productImg:{width:"100%",height:CARD_W*1.05,backgroundColor:"#F6F6F6"},
  cardBody:{flexDirection:"row",padding:10,alignItems:"flex-start",gap:8},
  name:{fontSize:13,fontWeight:"700",color:colors.winkBlack},
  size:{fontSize:11,color:"#8D8D8D",marginTop:2},
  price:{fontSize:13,fontWeight:"800",color:colors.officialPink},
  oldPrice:{fontSize:11,color:"#9B9B9B",textDecorationLine:"line-through"},
  heartBtn:{width:28,height:28,borderRadius:14,alignItems:"center",justifyContent:"center",borderColor:"#EFEFEF",borderWidth:1},
  shadow:{shadowColor:"#000",shadowOpacity:0.06,shadowRadius:10,shadowOffset:{width:0,height:4},elevation:3},
});
