// app/details.tsx
import { Ionicons } from "@expo/vector-icons";
import { router, useLocalSearchParams } from "expo-router";
import React from "react";
import {
  Image,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

export default function DetailsPage() {
  const params = useLocalSearchParams();

  const detailImageParam = params.detailImage;

  const imageSource = detailImageParam
    ? JSON.parse(detailImageParam as string)
    : require("../assets/images/cofee-2-detail.png");

  return (
    <SafeAreaView style={styles.safeArea}>
      {/* --- HEADER --- */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <Ionicons name="chevron-back" size={24} color="#2F2D2C" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Detail</Text>
        <TouchableOpacity>
          <Ionicons name="heart-outline" size={24} color="#2F2D2C" />
        </TouchableOpacity>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* --- MAIN IMAGE --- */}
        <View style={styles.imageWrapper}>
          <Image
            source={imageSource}
            style={styles.detailImage}
            resizeMode="cover"
          />
        </View>

        {/* --- TITLE, RATING & ICONS --- */}
        <View style={styles.contentContainer}>
          <View style={styles.topRow}>
            {/* LEFT SIDE: Title, Ice/Hot, Rating */}
            <View style={styles.leftCol}>
              <Text style={styles.title}>{params.name || "Coffee Name"}</Text>
              <Text style={styles.subtitle}>Ice/Hot</Text>
              <View style={styles.ratingRow}>
                <Ionicons name="star" size={16} color="#FBBE21" />
                <Text style={styles.ratingText}>
                  {params.rating || "4.8"}{" "}
                  <Text style={styles.reviewCount}>(230)</Text>
                </Text>
              </View>
            </View>

            {/* RIGHT SIDE: 3 Small Icons */}
            <View style={styles.rightCol}>
              {/* Icon 1: Fast Delivery */}
              <View style={styles.iconBox}>
                <Image
                  source={require("../assets/images/fast-delivery.png")}
                  style={styles.smallIcon}
                />
              </View>

              {/* Icon 2: Quality Bean */}
              <View style={styles.iconBox}>
                <Image
                  source={require("../assets/images/quality-bean.png")}
                  style={styles.smallIcon}
                />
              </View>

              {/* Icon 3: Extra Milk */}
              <View style={styles.iconBox}>
                <Image
                  source={require("../assets/images/extra-milk.png")}
                  style={styles.smallIcon}
                />
              </View>
            </View>
          </View>

          {/* --- DESCRIPTION --- */}
          <Text style={styles.sectionLabel}>Description</Text>
          <Text style={styles.description}>
            A cappuccino is an approximately 150 ml (5 oz) beverage, with 25 ml
            of espresso coffee and 85ml of fresh milk the fo...
            <Text style={styles.readMore}> Read More</Text>
          </Text>

          {/* --- SIZE SELECTOR (PLACEHOLDER) --- */}
          <Text style={styles.sectionLabel}>Size</Text>
          <View style={styles.sizeRow}>
            <TouchableOpacity style={styles.sizeButton}>
              <Text style={styles.sizeText}>S</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.sizeButton, styles.sizeButtonActive]}
            >
              <Text style={styles.sizeTextActive}>M</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.sizeButton}>
              <Text style={styles.sizeText}>L</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>

      {/* --- BUY NOW FOOTER --- */}
      <View style={styles.footer}>
        <View>
          <Text style={styles.priceLabel}>Price</Text>
          <Text style={styles.priceValue}>$ {params.price || "4.53"}</Text>
        </View>
        <TouchableOpacity
          style={styles.buyButton}
          onPress={() => router.push("/order")}
        >
          <Text style={styles.buyText}>Buy Now</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#FAF9F9",
    padding: 10,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingVertical: 35,
    paddingTop: 70,
  },
  headerTitle: {
    fontSize: 18,
    fontFamily: "Sora-Bold",
    color: "#2F2D2C",
  },
  imageWrapper: {
    paddingHorizontal: 20,
    marginBottom: 15,
  },
  detailImage: {
    width: "100%",
    height: 250,
    borderRadius: 20,
  },
  contentContainer: {
    paddingHorizontal: 20,
  },
  topRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 20,
    paddingRight: 10,
  },
  leftCol: {
    flex: 1,
    paddingRight: 10,
  },
  rightCol: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  title: {
    fontSize: 22,
    fontFamily: "Sora-Bold",
    color: "#2F2D2C",
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 14,
    fontFamily: "Sora-Regular",
    color: "#2F2D2C",
    marginBottom: 8,
  },
  ratingRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 20,
    paddingBottom: 10,
    borderBottomWidth: 1,
    borderBottomColor: "#F3F3F3",
  },
  ratingText: {
    fontSize: 14,
    fontFamily: "Sora-Bold",
    color: "#2F2D2C",
    marginLeft: 5,
  },
  reviewCount: {
    color: "#989898",
    fontFamily: "Sora-Regular",
    fontWeight: "400",
  },
  iconBox: {
    width: 42,
    height: 42,
    backgroundColor: "#F9F9F9",
    borderRadius: 8,
    justifyContent: "center",
    alignItems: "center",
  },
  smallIcon: {
    width: 28,
    height: 28,
    resizeMode: "contain",
  },
  sectionLabel: {
    fontSize: 16,
    fontFamily: "Sora-Bold",
    color: "#2F2D2C",
    marginBottom: 10,
  },
  description: {
    fontSize: 14,
    fontFamily: "Sora-Regular",
    color: "#989898",
    lineHeight: 22,
    marginBottom: 20,
  },
  readMore: {
    color: "#C67C4E",
    fontFamily: "Sora-Bold",
  },
  sizeRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 30,
  },
  sizeButton: {
    flex: 1,
    paddingVertical: 12,
    marginHorizontal: 5,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#E3E3E3",
    alignItems: "center",
  },
  sizeButtonActive: {
    backgroundColor: "#F9F2ED",
    borderColor: "#C67C4E",
  },
  sizeText: {
    fontFamily: "Sora-Bold",
    color: "#2F2D2C",
  },
  sizeTextActive: {
    fontFamily: "Sora-Bold",
    color: "#C67C4E",
  },
  footer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingVertical: 15,
    borderTopWidth: 1,
    borderTopColor: "#F3F3F3",
    height: 140,
  },
  priceLabel: {
    fontSize: 14,
    fontFamily: "Sora-Regular",
    color: "#989898",
    marginBottom: 2,
  },
  priceValue: {
    fontSize: 18,
    fontFamily: "Sora-Bold",
    color: "#C67C4E",
  },
  buyButton: {
    backgroundColor: "#C67C4E",
    paddingVertical: 20,
    paddingHorizontal: 40,
    borderRadius: 16,
    width: 217,
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
  },
  buyText: {
    color: "#FFFFFF",
    fontFamily: "Sora-Bold",
    fontSize: 16,
  },
});
