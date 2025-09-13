import { Tabs } from "expo-router";
import { View, TouchableOpacity, StyleSheet, Text, Image } from "react-native";
import homeIcon from "../../assets/icons/home.png";
import categoriesIcon from "../../assets/icons/categories.png";
import shopIcon from "../../assets/icons/shop.png";
import meIcon from "../../assets/icons/me.png";

const colors = { officialPink: "#F8836F", pureWhite: "#FFF" };

// Mapeo de pestañas con iconos locales
const META: Record<string, { label: string; icon: any }> = {
  home:       { label: "Home",        icon: require("../../assets/icons/home.png") },
  categories: { label: "Categorías",  icon: require("../../assets/icons/categories.png") },
  bag:        { label: "Carrito",     icon: require("../../assets/icons/shop.png") },
  profile:    { label: "Yo",          icon: require("../../assets/icons/me.png") },
};

export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={{ headerShown: false, tabBarStyle: { display: "none" } }}
      tabBar={(props) => <CustomTabBar {...props} />}
    >
      <Tabs.Screen name="home" />
      <Tabs.Screen name="categories" />
      <Tabs.Screen name="bag" />
      <Tabs.Screen name="profile" />
    </Tabs>
  );
}

function CustomTabBar({ state, navigation }: any) {
  const order = ["home", "categories", "bag", "profile"];
  const routes = order
    .map((name) => state.routes.find((r: any) => r.name === name))
    .filter(Boolean);

  return (
    <View style={styles.container}>
      {routes.map((route: any) => {
        const meta = META[route.name];
        const isFocused = state.routes[state.index]?.key === route.key;

        const onPress = () => {
          const evt = navigation.emit({
            type: "tabPress",
            target: route.key,
            canPreventDefault: true,
          });
          if (!isFocused && !evt.defaultPrevented) {
            navigation.navigate(route.name);
          }
        };

        return (
          <TouchableOpacity
            key={route.key}
            onPress={onPress}
            style={styles.tabButton}
          >
            <Image
              source={meta.icon}
              style={{
                width: 24,
                height: 24,
                resizeMode: "contain",
               
              }}
            />
            <Text
              style={{
                color: isFocused ? colors.officialPink : "gray",
                fontSize: 12,
                marginTop: 4,
              }}
            >
              {meta.label}
            </Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: "absolute",
    bottom: 24,
    left: 24,
    right: 24,
    flexDirection: "row",
    justifyContent: "space-around",
    backgroundColor: colors.pureWhite,
    borderRadius: 32,
    paddingVertical: 12,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  tabButton: {
    alignItems: "center",
    justifyContent: "center",
  },
});
