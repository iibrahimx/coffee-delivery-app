import React from "react";
import { StyleSheet, Text, View } from "react-native";

export default function Notifications() {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>Notifications Page</Text>
      <Text style={styles.subText}>Coming Soon</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#0C0C0C",
  },
  text: { color: "#FFFFFF", fontSize: 20, fontFamily: "Sora-Bold" },
  subText: {
    color: "#FFFFFF",
    fontSize: 15,
    fontFamily: "Sora-Bold",
    marginTop: 8,
  },
});
