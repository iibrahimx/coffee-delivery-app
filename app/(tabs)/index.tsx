// app/(tabs)/index.tsx
import HomeHeader from "@/components/HomeHeader";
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

        <ScrollView
          style={styles.whiteBody}
          showsVerticalScrollIndicator={false}
        ></ScrollView>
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
    paddingHorizontal: 20,
    paddingTop: 20,
  },
});
