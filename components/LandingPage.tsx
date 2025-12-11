import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  Platform,
  StatusBar,
  Dimensions,
} from "react-native";
import * as Location from "expo-location";
import MapViewComponent from "@/components/MapView";
import {
  Map,
  Download,
  Navigation,
  AlertCircle,
  User,
} from "lucide-react-native";

const { height: SCREEN_HEIGHT } = Dimensions.get("window");

interface LandingPageProps {
  onStartTrail: () => void;
  onOfflineMaps: () => void;
  onFindPath: () => void;
  onEmergencySOS: () => void;
  onProfile: () => void;
}

export default function LandingPage({
  onStartTrail,
  onOfflineMaps,
  onFindPath,
  onEmergencySOS,
  onProfile,
}: LandingPageProps) {
  const [currentLocation, setCurrentLocation] = useState<{
    latitude: number;
    longitude: number;
  } | null>(null);

  useEffect(() => {
    (async () => {
      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status === "granted") {
        const location = await Location.getCurrentPositionAsync({
          accuracy: Location.Accuracy.Balanced,
        });
        setCurrentLocation({
          latitude: location.coords.latitude,
          longitude: location.coords.longitude,
        });
      }
    })();
  }, []);

  return (
    <SafeAreaView style={styles.safeArea}>
      {/* Header with Green Background */}
      <View style={styles.header}>
        <View style={styles.headerContent}>
          <View style={styles.headerLeft}>
            {/* Empty spacer to push title to right */}
          </View>
          <View style={styles.headerRight}>
            <Text style={styles.headerTitle}>TRACKTRAIL</Text>
            <Text style={styles.headerSubtitle}>Navigate with Confidence</Text>
          </View>
          <TouchableOpacity onPress={onProfile} style={styles.profileButton}>
            <User size={28} color="#FFFFFF" />
          </TouchableOpacity>
        </View>
      </View>

      {/* Main Content with White Background */}
      <View style={styles.contentContainer}>
        {/* Map Section */}
        <View style={styles.mapSection}>
          <Text style={styles.sectionTitle}>Live Location</Text>
          <View style={styles.mapContainer}>
            <MapViewComponent
              trail={[]}
              waypoints={[]}
              onMapPress={() => {}}
              onWaypointPress={() => {}}
              followUser={true}
            />
          </View>
        </View>

        {/* Current Location Box */}
        {currentLocation && (
          <View style={styles.locationBox}>
            <Text style={styles.locationLabel}>CURRENT LOCATION</Text>
            <Text style={styles.locationCoords}>
              {currentLocation.latitude.toFixed(6)}°,{" "}
              {currentLocation.longitude.toFixed(6)}°
            </Text>
          </View>
        )}

        {/* Action Buttons Grid - Adjusted to fit screen */}
        <View style={styles.buttonsSection}>
          <Text style={styles.sectionTitle}>Quick Actions</Text>
          <View style={styles.buttonsGrid}>
            <View style={styles.buttonRow}>
              <TouchableOpacity style={styles.button} onPress={onStartTrail}>
                <View style={styles.buttonIconContainer}>
                  <Map size={28} color="#18970C" />
                </View>
                <Text style={styles.buttonText}>Start Trail</Text>
              </TouchableOpacity>

              <TouchableOpacity style={styles.button} onPress={onOfflineMaps}>
                <View style={styles.buttonIconContainer}>
                  <Download size={28} color="#18970C" />
                </View>
                <Text style={styles.buttonText}>Offline Maps</Text>
              </TouchableOpacity>
            </View>

            <View style={styles.buttonRow}>
              <TouchableOpacity style={styles.button} onPress={onFindPath}>
                <View style={styles.buttonIconContainer}>
                  <Navigation size={28} color="#18970C" />
                </View>
                <Text style={styles.buttonText}>Find Path</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.buttonSOS}
                onPress={onEmergencySOS}
              >
                <View style={styles.buttonIconContainerSOS}>
                  <AlertCircle size={28} color="#FFFFFF" />
                </View>
                <Text style={styles.buttonTextSOS}>Emergency SOS</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#18970C",
    paddingTop: Platform.OS === "android" ? StatusBar.currentHeight : 0,
  },
  header: {
    backgroundColor: "#18970C",
    paddingTop: 12,
    paddingBottom: 20,
  },
  headerContent: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 20,
  },
  headerLeft: {
    flex: 1,
  },
  headerRight: {
    flex: 3,
    alignItems: "flex-end",
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#FFFFFF",
    letterSpacing: 2,
    textAlign: "right",
  },
  headerSubtitle: {
    fontSize: 12,
    color: "#FFFFFF",
    letterSpacing: 1,
    textAlign: "right",
    marginTop: 2,
  },
  profileButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "rgba(255, 255, 255, 0.2)",
    alignItems: "center",
    justifyContent: "center",
    marginLeft: 12,
  },
  contentContainer: {
    flex: 1,
    backgroundColor: "#FFFFFF",
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    marginTop: -15,
    paddingTop: 20,
    paddingHorizontal: 16,
    paddingBottom: 20,
    minHeight: SCREEN_HEIGHT * 0.7, // Ensure enough space
  },
  mapSection: {
    flex: 1,
    maxHeight: 240, // Fixed height for map
  },
  buttonsSection: {
    flex: 1,
    justifyContent: "flex-end",
    minHeight: 200, // Minimum height for buttons
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#18970C",
    letterSpacing: 1.2,
    marginBottom: 12,
    textAlign: "center",
  },
  mapContainer: {
    flex: 1,
    backgroundColor: "#F5F5F5",
    borderRadius: 12,
    overflow: "hidden",
    borderWidth: 1,
    borderColor: "#E0E0E0",
  },
  locationBox: {
    marginVertical: 12,
    padding: 14,
    backgroundColor: "#F8F8F8",
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#E0E0E0",
    alignItems: "center",
  },
  locationLabel: {
    color: "#666666",
    fontSize: 11,
    fontWeight: "bold",
    letterSpacing: 1.2,
    marginBottom: 4,
    textTransform: "uppercase",
  },
  locationCoords: {
    color: "#18970C",
    fontSize: 16,
    fontWeight: "bold",
    fontFamily: "monospace",
    textAlign: "center",
  },
  buttonsGrid: {
    width: "100%",
  },
  buttonRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 12,
    gap: 12,
  },
  button: {
    flex: 1,
    height: 100, // Fixed height for better fit
    backgroundColor: "#F8F8F8",
    borderRadius: 14,
    borderWidth: 1,
    borderColor: "#E0E0E0",
    alignItems: "center",
    justifyContent: "center",
    padding: 12,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  buttonSOS: {
    flex: 1,
    height: 100, // Fixed height for better fit
    backgroundColor: "#FF4444",
    borderRadius: 14,
    borderWidth: 1,
    borderColor: "#FF4444",
    alignItems: "center",
    justifyContent: "center",
    padding: 12,
    shadowColor: "#FF4444",
    shadowOffset: {
      width: 0,
      height: 3,
    },
    shadowOpacity: 0.3,
    shadowRadius: 3.84,
    elevation: 5,
  },
  buttonIconContainer: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: "rgba(45, 224, 27, 0.1)",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 8,
  },
  buttonIconContainerSOS: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: "rgba(255, 255, 255, 0.2)",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 8,
  },
  buttonText: {
    color: "#18970C",
    fontSize: 13,
    fontWeight: "bold",
    textAlign: "center",
    textTransform: "uppercase",
    letterSpacing: 0.8,
  },
  buttonTextSOS: {
    color: "#FFFFFF",
    fontSize: 13,
    fontWeight: "bold",
    textAlign: "center",
    textTransform: "uppercase",
    letterSpacing: 0.8,
  },
});
