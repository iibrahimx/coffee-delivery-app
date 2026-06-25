import { Ionicons } from "@expo/vector-icons";
import React from "react";
import {
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

export default function HomeHeader() {
  return (
    <View style={styles.darkHeader}>
      {/* Location Row */}
      <View style={styles.locationWrapper}>
        <Text style={styles.locationLabel}>Location</Text>
        <View style={styles.locationRow}>
          <Text style={styles.locationText}>Bitzen, Tanjungbalai</Text>
          <Ionicons
            name="chevron-down"
            size={16}
            color="#FFFFFF"
            style={styles.dropdownIcon}
          />
        </View>
      </View>

      {/* Search & Filter Row */}
      <View style={styles.searchRow}>
        <View style={styles.searchBar}>
          <Ionicons name="search-outline" size={20} color="#989898" />
          {/* <Text style={styles.searchPlaceholder}>Search coffee</Text> */}
          <TextInput
            style={styles.searchInput}
            placeholder="Search coffee"
            placeholderTextColor="#989898"
            selectionColor="#C67C4E"
          />
        </View>
        <TouchableOpacity style={styles.filterButton}>
          <Ionicons name="options" size={20} color="#FFFFFF" />
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  darkHeader: {
    backgroundColor: "#0C0C0C",
    paddingHorizontal: 20,
    paddingTop: 60,
    paddingBottom: 90,
  },
  locationWrapper: {
    marginBottom: 20,
  },
  locationLabel: {
    color: "#989898",
    fontFamily: "Sora-Regular",
    fontSize: 12,
    marginBottom: 4,
  },
  locationRow: {
    flexDirection: "row",
    alignItems: "center",
  },
  locationText: {
    color: "#FFFFFF",
    fontFamily: "Sora-Bold",
    fontSize: 16,
  },
  dropdownIcon: {
    marginLeft: 5,
    marginTop: 2,
  },
  searchRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    gap: 10,
  },
  searchBar: {
    flex: 1,
    height: 50,
    backgroundColor: "#141921",
    borderRadius: 12,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 15,
  },
  searchInput: {
    flex: 1,
    color: "#FFFFFF",
    fontFamily: "Sora-Regular",
    fontSize: 14,
    marginLeft: 10,
    padding: 0,
  },
  filterButton: {
    width: 50,
    height: 50,
    backgroundColor: "#C67C4E",
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
  },
});
