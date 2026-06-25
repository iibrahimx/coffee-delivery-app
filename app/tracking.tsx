import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import React from "react";
import {
  Image,
  SafeAreaView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

export default function TrackingPage() {
  return (
    <View style={styles.container}>
      <Image
        source={require("../assets/images/map.png")}
        style={styles.mapImage}
        resizeMode="cover"
      />

      {/* ------- MAP OVERLAYS ------- */}
      <Image
        source={require("../assets/images/route.png")}
        style={styles.routeLine}
      />

      <View style={styles.startPinContainer}>
        <Image
          source={require("../assets/images/location.png")}
          style={styles.startPin}
        />
      </View>

      <View style={styles.endPinContainer}>
        <Image
          source={require("../assets/images/driver.png")}
          style={styles.endPin}
        />
      </View>

      {/* TOP BACK BUTTON */}
      <SafeAreaView style={styles.topOverlay}>
        <View style={styles.header}>
          <TouchableOpacity
            style={styles.backButton}
            onPress={() => router.back()}
          >
            <Ionicons name="chevron-back" size={24} color="#2F2D2C" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Detail</Text>
          <TouchableOpacity style={styles.locateIcon}>
            <Image
              source={require("../assets/images/gps.png")}
              style={styles.smallIcon}
            />
          </TouchableOpacity>
        </View>
      </SafeAreaView>

      {/* BOTTOM OVERLAY CARD */}
      <View style={styles.bottomCard}>
        {/* Timer and Address */}
        <View style={styles.timerSection}>
          <Text style={styles.timerText}>10 minutes left</Text>
          <Text style={styles.addressText}>Delivery to Jl. Kpg Sutoyo</Text>
        </View>

        {/* Progress Bars */}
        <View style={styles.progressSegmentsRow}>
          <View
            style={[styles.progressSegment, styles.progressSegmentActive]}
          />
          <View
            style={[styles.progressSegment, styles.progressSegmentActive]}
          />
          <View
            style={[styles.progressSegment, styles.progressSegmentInactive]}
          />
        </View>

        {/* Status Text */}
        <View style={styles.statusRow}>
          <View style={styles.statusIconBox}>
            <Image
              source={require("../assets/images/delivery-man.png")}
              style={styles.driverImage}
            />
          </View>
          <View style={styles.statusTextContainer}>
            <Text style={styles.statusTitle}>Delivered your order</Text>
            <Text style={styles.statusSubtitle}>
              We will deliver your goods to you in the shortest possible time.
            </Text>
          </View>
        </View>

        {/* Driver Profile */}
        <View style={styles.driverRow}>
          <View style={styles.driverInfo}>
            <Image
              source={require("../assets/images/driver-profile.png")}
              style={styles.driverImage}
            />
            <View>
              <Text style={styles.driverName}>Brooklyn Simmons</Text>
              <Text style={styles.driverRole}>Personal Courier</Text>
            </View>
          </View>
          <TouchableOpacity style={styles.callButton}>
            <Image
              source={require("../assets/images/phone-icon.png")}
              style={styles.smallIcon}
            />
            {/* <Ionicons name="call-outline" size={20} color="#FFFFFF" /> */}
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingVertical: 20,
  },
  headerTitle: {
    fontSize: 18,
    fontFamily: "Sora-Bold",
    color: "#2F2D2C",
  },
  locateIcon: {
    width: 40,
    height: 40,
    backgroundColor: "#EDEDED",
    borderRadius: 8,
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
  },
  smallIcon: {
    width: 24,
    height: 24,
    resizeMode: "contain",
    borderRadius: 8,
  },
  mapImage: {
    width: "100%",
    height: "100%",
    position: "absolute",
    top: 0,
    left: 0,
  },
  routeLine: {
    position: "absolute",
    top: "19%",
    left: "22%",
    zIndex: 5,
  },
  startPin: {
    position: "absolute",
    top: "42%",
    left: "22%",
    width: 18,
    height: 18,
    resizeMode: "contain",
    zIndex: 6,
  },
  startPinContainer: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    position: "absolute",
    width: 30,
    height: 35,
    borderRadius: 20,
    top: "22.5%",
    right: "75%",
    resizeMode: "contain",
    zIndex: 6,
  },
  endPin: {
    position: "absolute",
    top: "35%",
    right: "35%",
    width: 15,
    height: 15,
    resizeMode: "contain",
    zIndex: 6,
  },
  endPinContainer: {
    position: "absolute",
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "#FFFFFF",
    top: "33%",
    right: "35%",
    resizeMode: "contain",
    zIndex: 6,
  },
  topOverlay: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    zIndex: 10,
    paddingTop: 50,
    paddingHorizontal: 20,
  },
  backButton: {
    width: 40,
    height: 40,
    backgroundColor: "#FFFFFF",
    borderRadius: 8,
    justifyContent: "center",
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 4,
  },
  bottomCard: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: "#FFFFFF",
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    padding: 20,
    paddingBottom: 30,
    paddingHorizontal: 30,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: -4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 6,
  },
  timerSection: {
    alignItems: "center",
    marginBottom: 30,
    marginTop: 30,
  },
  timerText: {
    fontSize: 18,
    fontFamily: "Sora-Bold",
    color: "#2F2D2C",
    marginBottom: 4,
  },
  addressText: {
    fontSize: 12,
    fontFamily: "Sora-Regular",
    color: "#989898",
  },
  progressSegmentsRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    gap: 8,
    height: 4,
    backgroundColor: "#F3F3F3",
    borderRadius: 2,
    marginBottom: 25,
    paddingHorizontal: 10,
  },
  progressSegment: {
    flex: 1,
    height: 4,
    borderRadius: 2,
    backgroundColor: "#F3F3F3",
  },
  progressSegmentActive: {
    backgroundColor: "#2AB577",
  },
  progressSegmentInactive: {
    backgroundColor: "#E3E3E3",
  },
  statusRow: {
    flexDirection: "row",
    alignItems: "flex-start",
    borderWidth: 1,
    borderColor: "#E3E3E3",
    borderRadius: 16,
    padding: 12,
    marginBottom: 15,
    height: 77,
    gap: 16,
  },
  statusIconBox: {
    width: 56,
    height: 56,
    backgroundColor: "#F9F9F9",
    borderRadius: 10,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
  },
  statusTextContainer: {
    flex: 1,
  },
  statusTitle: {
    fontSize: 14,
    fontFamily: "Sora-Bold",
    color: "#242424",
    marginBottom: 4,
  },
  statusSubtitle: {
    fontSize: 12,
    fontFamily: "Sora-Regular",
    color: "#A2A2A2",
    lineHeight: 16,
  },
  driverRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 4,
    marginBottom: 25,
  },
  driverInfo: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  driverImage: {
    width: 56,
    height: 56,
    borderRadius: 14,
  },
  driverName: {
    fontSize: 14,
    fontFamily: "Sora-Bold",
    color: "#2F2D2C",
  },
  driverRole: {
    fontSize: 12,
    fontFamily: "Sora-Regular",
    color: "#989898",
  },
  callButton: {
    backgroundColor: "#FFFF",
    borderWidth: 1,
    borderColor: "#E3E3E3",
    width: 44,
    height: 44,
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
  },
});
