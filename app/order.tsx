import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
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

export default function OrderPage() {
  return (
    <SafeAreaView style={styles.safeArea}>
      {/* HEADER */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <Ionicons name="chevron-back" size={24} color="#2F2D2C" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Order</Text>
        <View style={{ width: 24 }} />
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        style={styles.scrollView}
      >
        {/* DELIVER / PICK UP TOGGLE */}
        <View style={styles.toggleContainer}>
          <TouchableOpacity style={styles.toggleButtonActive}>
            <Text style={styles.toggleTextActive}>Deliver</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.toggleButtonInactive}>
            <Text style={styles.toggleTextInactive}>Pick Up</Text>
          </TouchableOpacity>
        </View>

        {/* DELIVERY ADDRESS */}
        <View style={styles.addressContainer}>
          <Text style={styles.sectionLabel}>Delivery Address</Text>
          <Text style={styles.addressTitle}>Jl. Kpg Sutoyo</Text>
          <Text style={styles.addressSubtitle}>
            Kpg. Sutoyo No. 620, Bitzen, Tanjungbalai.
          </Text>
          <View style={styles.addressActions}>
            <TouchableOpacity style={styles.actionButton}>
              <Ionicons name="create-outline" size={16} color="#2F2D2C" />
              <Text style={styles.actionText}>Edit Address</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.actionButton}>
              <Ionicons
                name="document-text-outline"
                size={16}
                color="#2F2D2C"
              />
              <Text style={styles.actionText}>Add Note</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* ORDER SUMMARY CARD */}
        <View style={styles.summaryCard}>
          <View style={styles.summaryLeft}>
            <View style={styles.iconBox}>
              <Image
                source={require("../assets/images/coffe-2.png")}
                style={styles.smallIcon}
              />
            </View>
            <View>
              <Text style={styles.summaryLabel}>Caffe Mocha</Text>
              <Text style={styles.subtitle}>Deep Foam</Text>
            </View>
          </View>
          <View style={styles.quantityRow}>
            <TouchableOpacity style={styles.quantityBtn}>
              <Image
                source={require("../assets/images/minus.png")}
                style={styles.quantityIcon}
              />
            </TouchableOpacity>
            <Text style={styles.quantityText}>1</Text>
            <TouchableOpacity>
              <Image
                source={require("../assets/images/pluscircle.png")}
                style={styles.quantityIcon}
              />
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.line} />

        {/* DISCOUNT */}
        <TouchableOpacity style={styles.discountRow}>
          <Image
            source={require("../assets/images/discount.png")}
            style={styles.quantityIcon}
          />
          <Text style={styles.discountText}>1 Discount is Applies</Text>
          <Ionicons name="chevron-forward" size={18} color="#2F2D2C" />
        </TouchableOpacity>

        {/* PAYMENT SUMMARY */}
        <Text style={styles.sectionLabel}>Payment Summary</Text>
        <View style={styles.paymentRow}>
          <Text style={styles.paymentLabel}>Price</Text>
          <Text style={styles.paymentValue}>$ 4.53</Text>
        </View>
        <View style={styles.paymentRow}>
          <Text style={styles.paymentLabel}>Delivery Fee</Text>
          <Text style={styles.paymentValue}>$ 1.0</Text>
        </View>
      </ScrollView>

      <View style={styles.footerContainer}>
        {/* PAYMENT METHOD */}
        <View style={styles.paymentMethod}>
          <View style={styles.paymentMethodLeft}>
            <Ionicons name="wallet-outline" size={20} color="#C67C4E" />
            <View>
              <Text style={styles.paymentMethodTitle}>Cash/Wallet</Text>
              <Text style={styles.paymentMethodSub}>$ 5.53</Text>
            </View>
          </View>
          <Ionicons name="chevron-down" size={20} color="#2F2D2C" />
        </View>

        {/* FIXED ORDER BUTTON */}
        <View style={styles.footer}>
          <TouchableOpacity
            style={styles.orderButton}
            onPress={() => router.push("/tracking")}
          >
            <Text style={styles.orderButtonText}>Order</Text>
          </TouchableOpacity>
        </View>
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
    paddingVertical: 15,
    paddingTop: 50,
    marginBottom: 20,
  },
  headerTitle: {
    fontSize: 18,
    fontFamily: "Sora-Bold",
    color: "#2F2D2C",
  },
  scrollView: {
    flex: 1,
    paddingHorizontal: 20,
  },
  toggleContainer: {
    flexDirection: "row",
    backgroundColor: "#EDEDED",
    borderRadius: 12,
    padding: 4,
    marginBottom: 20,
  },
  toggleButtonActive: {
    flex: 1,
    backgroundColor: "#C67C4E",
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: "center",
  },
  toggleButtonInactive: {
    flex: 1,
    paddingVertical: 12,
    alignItems: "center",
    backgroundColor: "#EDEDED",
  },
  toggleTextActive: { color: "#FFFFFF", fontFamily: "Sora-Bold" },
  toggleTextInactive: { color: "#242424", fontFamily: "Sora-Regular" },
  addressContainer: {
    marginBottom: 30,
    borderBottomWidth: 1,
    borderBottomColor: "#E3E3E3",
    paddingBottom: 18,
  },
  sectionLabel: {
    fontFamily: "Sora-Bold",
    fontSize: 16,
    color: "#2F2D2C",
    marginBottom: 16,
  },
  addressTitle: {
    fontFamily: "Sora-Bold",
    fontSize: 16,
    color: "#2F2D2C",
    marginBottom: 10,
  },
  addressSubtitle: {
    fontFamily: "Sora-Regular",
    fontSize: 12,
    color: "#989898",
    marginBottom: 10,
  },
  addressActions: { flexDirection: "row", gap: 10 },
  actionButton: {
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#A2A2A2",
    borderRadius: 16,
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  actionText: {
    fontSize: 12,
    fontFamily: "Sora-Regular",
    color: "#2F2D2C",
    marginLeft: 4,
  },
  summaryCard: {
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#F3F3F3",
    borderRadius: 16,
    padding: 15,
    marginBottom: 20,
    display: "flex",
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  summaryLeft: {
    display: "flex",
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    gap: 8,
  },
  iconBox: {
    width: 60,
    height: 60,
    backgroundColor: "#F9F9F9",
    borderRadius: 8,
    justifyContent: "center",
    alignItems: "center",
  },
  smallIcon: {
    width: 54,
    height: 54,
    resizeMode: "contain",
    borderRadius: 8,
  },
  summaryLabel: {
    fontFamily: "Sora-Bold",
    fontSize: 16,
    color: "#2F2D2C",
    marginBottom: 4,
  },
  subtitle: {
    fontFamily: "Sora-Regular",
    fontSize: 12,
    color: "#989898",
    marginBottom: 10,
  },
  quantityRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 15,
  },
  quantityBtn: {
    width: 20,
    height: 20,
    color: "#989898",
    borderWidth: 1,
    padding: 4,
    backgroundColor: "#F9F9F9",
    borderColor: "#F9F9F9",
    borderRadius: 8,
    justifyContent: "center",
    alignItems: "center",
  },
  quantityIcon: {
    width: 16,
    height: 16,
    resizeMode: "contain",
    borderRadius: 8,
  },
  quantityText: { fontSize: 16, fontFamily: "Sora-Bold", color: "#2F2D2C" },
  line: {
    borderWidth: 1,
    borderColor: "#F9F2ED",
    marginBottom: 20,
  },
  discountRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#EDEDED",
    borderRadius: 16,
    height: 56,
    padding: 15,
    marginBottom: 20,
    gap: 2,
  },
  discountText: {
    fontFamily: "Sora-Bold",
    fontSize: 14,
    color: "#2F2D2C",
    flex: 1,
    marginHorizontal: 10,
  },
  paymentRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 8,
  },
  paymentLabel: { fontFamily: "Sora-Regular", color: "#989898" },
  paymentValue: { fontFamily: "Sora-Bold", color: "#2F2D2C" },
  paymentMethod: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    padding: 15,
    marginTop: 15,
    marginBottom: 20,
  },
  paymentMethodLeft: { flexDirection: "row", alignItems: "center", gap: 10 },
  paymentMethodTitle: { fontFamily: "Sora-Bold", color: "#2F2D2C" },
  paymentMethodSub: {
    fontFamily: "Sora-Regular",
    fontSize: 12,
    color: "#989898",
  },
  footerContainer: {
    paddingHorizontal: 20,
    paddingVertical: 15,
    borderTopWidth: 1,
    borderTopColor: "#F3F3F3",
    display: "flex",
    borderRadius: 16,
    backgroundColor: "#FFFFFF",
  },
  footer: {
    paddingHorizontal: 20,
    paddingVertical: 15,
  },
  orderButton: {
    backgroundColor: "#C67C4E",
    paddingVertical: 16,
    borderRadius: 16,
    alignItems: "center",
    height: 56,
    marginBottom: 8,
  },
  orderButtonText: { color: "#FFFFFF", fontFamily: "Sora-Bold", fontSize: 16 },
});
