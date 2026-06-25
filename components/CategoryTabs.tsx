import React, { useState } from "react";
import { ScrollView, StyleSheet, Text, TouchableOpacity } from "react-native";

const categories = ["All Coffee", "Macchiato", "Latte", "Americano"];

export default function CategoryTabs() {
  const [activeCategory, setActiveCategory] = useState("All Coffee");

  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      style={styles.tabsContainer}
    >
      {categories.map((category, index) => {
        const isActive = category === activeCategory;

        return (
          <TouchableOpacity
            key={index}
            style={[styles.tabButton, isActive && styles.activeTabButton]}
            onPress={() => setActiveCategory(category)}
          >
            <Text style={[styles.tabText, isActive && styles.activeTabText]}>
              {category}
            </Text>
          </TouchableOpacity>
        );
      })}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  tabsContainer: {
    flexGrow: 0,
    marginBottom: 15,
  },
  tabButton: {
    paddingHorizontal: 20,
    paddingVertical: 8,
    marginRight: 15,
    borderRadius: 10,
    backgroundColor: "#FFFFFF",
  },
  activeTabButton: {
    backgroundColor: "#8D6E63",
  },
  tabText: {
    fontFamily: "Sora-Regular",
    color: "#52555A",
    fontSize: 14,
  },
  activeTabText: {
    color: "#FFFFFF",
    fontFamily: "Sora-Bold",
  },
});
