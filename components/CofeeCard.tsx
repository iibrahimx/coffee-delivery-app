import { CoffeeItem } from "@/data/cofeeData";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import React from "react";
import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";

interface CoffeeCardProps {
  coffee: CoffeeItem;
}

export default function CoffeeCard({ coffee }: CoffeeCardProps) {
  return (
    <TouchableOpacity
      style={styles.card}
      onPress={() =>
        router.push({
          pathname: "/details",
          params: {
            id: coffee.id,
            name: coffee.name,
            description: coffee.description,
            price: coffee.price,
            rating: coffee.rating,
            image: JSON.stringify(coffee.image),
            detailImage: JSON.stringify(coffee.detailImage),
          },
        })
      }
    >
      <View style={styles.imageWrapper}>
        <Image source={coffee.image} style={styles.coffeeImage} />
        <View style={styles.ratingBadge}>
          <Ionicons name="star" size={14} color="#FBBE21" />
          <Text style={styles.ratingText}>{coffee.rating}</Text>
        </View>
      </View>

      <View style={styles.detailsWrapper}>
        <Text style={styles.name}>{coffee.name}</Text>
        <Text style={styles.description}>{coffee.description}</Text>

        <View style={styles.bottomRow}>
          <Text style={styles.price}>$ {coffee.price}</Text>
          <TouchableOpacity style={styles.addButton}>
            <Ionicons name="add" size={20} color="#FFFFFF" />
          </TouchableOpacity>
        </View>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    width: "48%",
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    padding: 10,
    marginBottom: 15,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 5,
    elevation: 2,
  },
  imageWrapper: {
    position: "relative",
    marginBottom: 10,
  },
  coffeeImage: {
    width: "100%",
    height: 160,
    borderRadius: 12,
    resizeMode: "cover",
  },
  ratingBadge: {
    position: "absolute",
    top: 8,
    right: 8,
    backgroundColor: "rgba(0,0,0,0.5)",
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 6,
    paddingVertical: 4,
    borderRadius: 8,
  },
  ratingText: {
    color: "#FFFFFF",
    fontSize: 12,
    fontFamily: "Sora-Bold",
    marginLeft: 4,
  },
  detailsWrapper: {
    paddingHorizontal: 4,
  },
  name: {
    fontSize: 20,
    fontFamily: "Sora-Bold",
    color: "#2F2D2C",
    marginBottom: 2,
  },
  description: {
    fontSize: 16,
    fontFamily: "Sora-Regular",
    color: "#989898",
    marginBottom: 10,
  },
  bottomRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  price: {
    fontSize: 20,
    fontFamily: "Sora-Bold",
    color: "#2F2D2C",
  },
  addButton: {
    backgroundColor: "#C67C4E",
    width: 28,
    height: 28,
    borderRadius: 8,
    justifyContent: "center",
    alignItems: "center",
  },
});
