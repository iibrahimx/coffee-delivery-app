import React from "react";
import { Image, StyleSheet, Text, View } from "react-native";

export default function PromoBanner() {
  return (
    <View style={styles.bannerContainer}>
      <View style={styles.tagContainer}>
        <Text style={styles.tagText}>Promo</Text>
      </View>

      <View style={styles.textContainer}>
        <Text style={styles.bannerTitle}>Buy one get</Text>
        <Text style={styles.bannerTitle}>one FREE</Text>
      </View>

      <View style={styles.imageContainer}>
        <Image
          source={require("../assets/images/coffe-1.png")}
          style={styles.coffeeImage}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  bannerContainer: {
    backgroundColor: "#8D6E63",
    borderRadius: 20,
    padding: 20,
    paddingTop: 60,
    paddingBottom: 30,
    flexDirection: "row",
    height: 140,
    position: "relative",
    overflow: "hidden",
    marginBottom: 10,
  },
  tagContainer: {
    position: "absolute",
    top: 10,
    left: 10,
    backgroundColor: "#E53935",
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 8,
  },
  tagText: {
    color: "#FFFFFF",
    fontFamily: "Sora-Bold",
    fontSize: 12,
  },
  textContainer: {
    flex: 1,
    justifyContent: "center",
    zIndex: 2,
  },
  bannerTitle: {
    color: "#FFFFFF",
    fontFamily: "Sora-Bold",
    fontSize: 32,
    marginBottom: 2,
    marginTop: 2,
  },
  imageContainer: {
    flex: 1,
    alignItems: "flex-end",
    justifyContent: "center",
    zIndex: 1,
  },
  coffeeImage: {
    width: 140,
    height: 140,
    borderRadius: 60,
    position: "absolute",
    right: -10,
    bottom: -30,
  },
});
