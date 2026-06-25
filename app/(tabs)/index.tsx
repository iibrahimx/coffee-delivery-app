import CategoryTabs from "@/components/CategoryTabs";
import CoffeeCard from "@/components/CofeeCard";
import HomeHeader from "@/components/HomeHeader";
import PromoBanner from "@/components/PromoBanner";
import { coffeeData } from "@/data/cofeeData";
import React from "react";
import {
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  View,
} from "react-native";

export default function HomeScreen() {
  return (
    <View style={styles.outerContainer}>
      <StatusBar barStyle="light-content" backgroundColor="#0C0C0C" />

      <SafeAreaView style={styles.safeArea}>
        <HomeHeader />

        <View style={{ height: 0, marginTop: -60 }} />

        <View style={{ paddingHorizontal: 20, marginBottom: 15 }}>
          <PromoBanner />
        </View>

        <ScrollView
          style={styles.whiteBody}
          showsVerticalScrollIndicator={false}
        >
          <View style={{ paddingHorizontal: 25 }}>
            <CategoryTabs />
          </View>

          <View style={{ paddingHorizontal: 0, paddingTop: 10 }}>
            <View style={{ paddingHorizontal: 20 }}>
              <View
                style={{
                  flexDirection: "row",
                  flexWrap: "wrap",
                  justifyContent: "space-between",
                }}
              >
                {coffeeData.map((item) => (
                  <CoffeeCard key={item.id} coffee={item} />
                ))}
              </View>
            </View>
          </View>
        </ScrollView>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  outerContainer: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },
  safeArea: {
    flex: 1,
    paddingTop: 0,
  },
  whiteBody: {
    flex: 1,
    backgroundColor: "#FFFFFF",
    // paddingHorizontal: 20,
    // paddingTop: 20,
  },
});
