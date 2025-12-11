import React, { useEffect, useState } from "react";
import {
  View,
  StyleSheet,
  Platform,
  Text,
  TouchableOpacity,
  Dimensions,
} from "react-native";
import * as Location from "expo-location";
import { Waypoint, TrailPoint } from "@/types/trail";
import { Compass, Navigation } from "lucide-react-native";

const { width, height } = Dimensions.get("window");

interface MapViewComponentProps {
  trail: TrailPoint[];
  waypoints: Waypoint[];
  onMapPress: (coordinate: { latitude: number; longitude: number }) => void;
  onWaypointPress: (waypoint: Waypoint) => void;
  followUser?: boolean;
}

export default function MapViewComponent({
  trail,
  waypoints,
  onMapPress,
  onWaypointPress,
  followUser = true,
}: MapViewComponentProps) {
  const [location, setLocation] = useState<Location.LocationObject | null>(
    null
  );
  const [heading, setHeading] = useState<number | null>(null);

  useEffect(() => {
    let locationSubscription: Location.LocationSubscription | undefined;
    let headingSubscription: Location.LocationSubscription | undefined;

    (async () => {
      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== "granted") {
        return;
      }

      locationSubscription = await Location.watchPositionAsync(
        {
          accuracy: Location.Accuracy.BestForNavigation,
          timeInterval: 1000,
          distanceInterval: 1,
        },
        (newLocation) => {
          setLocation(newLocation);
        }
      );

      // Watch heading if available
      if (Location.hasServicesEnabledAsync()) {
        headingSubscription = await Location.watchHeadingAsync((newHeading) => {
          setHeading(newHeading.trueHeading);
        });
      }
    })();

    return () => {
      locationSubscription?.remove();
      headingSubscription?.remove();
    };
  }, [followUser]);

  return (
    <View style={styles.container}>
      {/* Map Background with Terrain Pattern */}
      <View style={styles.mapBackground}>
        {/* Terrain Pattern - More realistic grid */}
        {Array.from({ length: 15 }).map((_, i) => (
          <View
            key={`h-${i}`}
            style={[
              styles.gridLine,
              {
                top: `${i * 7}%`,
                width: "100%",
                height: 1,
                backgroundColor:
                  i % 3 === 0
                    ? "rgba(122, 143, 126, 0.3)"
                    : "rgba(122, 143, 126, 0.1)",
              },
            ]}
          />
        ))}
        {Array.from({ length: 15 }).map((_, i) => (
          <View
            key={`v-${i}`}
            style={[
              styles.gridLine,
              {
                left: `${i * 7}%`,
                height: "100%",
                width: 1,
                backgroundColor:
                  i % 3 === 0
                    ? "rgba(122, 143, 126, 0.3)"
                    : "rgba(122, 143, 126, 0.1)",
              },
            ]}
          />
        ))}

        {/* Contour lines - More realistic terrain */}
        <View
          style={[
            styles.contourLine,
            { top: "25%", left: "15%", width: "70%", height: "50%" },
          ]}
        />
        <View
          style={[
            styles.contourLine,
            { top: "35%", left: "25%", width: "50%", height: "30%" },
          ]}
        />
        <View
          style={[
            styles.contourLine,
            { top: "45%", left: "35%", width: "30%", height: "10%" },
          ]}
        />

        {/* Water/river representation */}
        <View style={styles.riverLine} />

        {/* Current location indicator with heading */}
        <View style={styles.locationContainer}>
          <View style={styles.locationPulse} />
          <View style={styles.locationDot}>
            {heading && (
              <View
                style={[
                  styles.headingIndicator,
                  { transform: [{ rotate: `${heading}deg` }] },
                ]}
              >
                <Navigation size={14} color="#1a1f2e" />
              </View>
            )}
          </View>
          {heading && (
            <Text style={styles.headingText}>{Math.round(heading)}°</Text>
          )}
        </View>

        {/* Trail visualization - Dynamic path */}
        {trail.length > 0 && (
          <View style={styles.trailContainer}>
            <View style={styles.trailPath}>
              {trail.slice(0, -1).map((point, index) => {
                const nextPoint = trail[index + 1];
                if (!nextPoint) return null;

                // Calculate positions (simplified for demo)
                const x1 = 30 + (index % 10) * 5;
                const y1 = 40 + (index % 8) * 5;
                const x2 = 30 + ((index + 1) % 10) * 5;
                const y2 = 40 + ((index + 1) % 8) * 5;

                return (
                  <View
                    key={`trail-${index}`}
                    style={[
                      styles.trailSegment,
                      {
                        left: `${x1}%`,
                        top: `${y1}%`,
                        width: `${
                          Math.sqrt(
                            Math.pow(x2 - x1, 2) + Math.pow(y2 - y1, 2)
                          ) * 10
                        }px`,
                        transform: [
                          {
                            rotate: `${Math.atan2(y2 - y1, x2 - x1)}rad`,
                          },
                        ],
                      },
                    ]}
                  />
                );
              })}
            </View>
            <Text style={styles.trailLabel}>
              TRAIL • {trail.length} POINTS • {(trail.length * 0.3).toFixed(1)}
              KM
            </Text>
          </View>
        )}

        {/* Waypoint markers - Better positioning */}
        {waypoints.map((waypoint, index) => (
          <TouchableOpacity
            key={waypoint.id}
            style={[
              styles.waypointMarker,
              {
                top: `${25 + ((index * 12) % 50)}%`,
                left: `${15 + ((index * 18) % 65)}%`,
                backgroundColor:
                  waypoint.type === "landmark"
                    ? "rgba(255, 165, 0, 0.2)"
                    : "rgba(0, 229, 255, 0.2)",
              },
            ]}
            onPress={() => onWaypointPress(waypoint)}
          >
            <View
              style={[
                styles.waypointDot,
                {
                  backgroundColor:
                    waypoint.type === "landmark" ? "#ffa500" : "#00e5ff",
                },
              ]}
            >
              <Text style={styles.waypointIcon}>
                {waypoint.type === "landmark" ? "📍" : "🚩"}
              </Text>
            </View>
            <View style={styles.waypointLabelContainer}>
              <Text style={styles.waypointName}>{waypoint.name}</Text>
              <Text style={styles.waypointDistance}>
                {(Math.random() * 2).toFixed(1)}KM
              </Text>
            </View>
          </TouchableOpacity>
        ))}

        {/* Compass */}
        <View style={styles.compassContainer}>
          <Compass size={24} color="#7a8f7e" />
          <Text style={styles.compassText}>N</Text>
        </View>

        {/* Bottom Info Bar */}
        <View style={styles.infoBar}>
          <View style={styles.infoSection}>
            <Text style={styles.infoLabel}>COORDINATES</Text>
            <Text style={styles.infoValue}>
              {location
                ? `${location.coords.latitude.toFixed(
                    6
                  )}° N, ${location.coords.longitude.toFixed(6)}° W`
                : "ACQUIRING GPS..."}
            </Text>
          </View>

          {location?.coords.altitude && (
            <View style={styles.infoSection}>
              <Text style={styles.infoLabel}>ALTITUDE</Text>
              <Text style={styles.infoValue}>
                {location.coords.altitude.toFixed(0)}M
              </Text>
            </View>
          )}

          {location?.coords.speed && location.coords.speed > 0 && (
            <View style={styles.infoSection}>
              <Text style={styles.infoLabel}>SPEED</Text>
              <Text style={styles.infoValue}>
                {(location.coords.speed * 3.6).toFixed(1)} KM/H
              </Text>
            </View>
          )}
        </View>

        {/* Map Controls */}
        <View style={styles.mapControls}>
          <TouchableOpacity
            style={styles.mapButton}
            onPress={() => {
              // Zoom in
            }}
          >
            <Text style={styles.mapButtonText}>+</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.mapButton}
            onPress={() => {
              // Zoom out
            }}
          >
            <Text style={styles.mapButtonText}>−</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.mapButton, styles.centerButton]}
            onPress={() => {
              // Center on location
            }}
          >
            <Navigation size={20} color="#00e5ff" />
          </TouchableOpacity>
        </View>

        {/* Tap to add waypoint */}
        <TouchableOpacity
          style={styles.tapArea}
          onPress={() => {
            if (location) {
              onMapPress({
                latitude: location.coords.latitude,
                longitude: location.coords.longitude,
              });
            } else {
              onMapPress({ latitude: 37.78825, longitude: -122.4324 });
            }
          }}
        >
          <Text style={styles.tapHint}>TAP MAP TO ADD WAYPOINT</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0a0f1e",
  },
  mapBackground: {
    flex: 1,
    position: "relative",
    overflow: "hidden",
    backgroundColor: "#1a2332",
  },
  gridLine: {
    position: "absolute",
  },
  contourLine: {
    position: "absolute",
    borderWidth: 1.5,
    borderColor: "rgba(122, 143, 126, 0.4)",
    borderRadius: 100,
  },
  riverLine: {
    position: "absolute",
    top: "60%",
    left: "10%",
    width: "80%",
    height: 8,
    backgroundColor: "rgba(0, 150, 255, 0.3)",
    borderRadius: 4,
  },
  locationContainer: {
    position: "absolute",
    top: "50%",
    left: "50%",
    marginLeft: -25,
    marginTop: -25,
    width: 50,
    height: 50,
    alignItems: "center",
    justifyContent: "center",
  },
  locationPulse: {
    position: "absolute",
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: "rgba(0, 229, 255, 0.15)",
    animation: "pulse 2s infinite",
  },
  locationDot: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: "#00e5ff",
    borderWidth: 3,
    borderColor: "#0a0f1e",
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#00e5ff",
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.8,
    shadowRadius: 12,
    elevation: 8,
  },
  headingIndicator: {
    position: "absolute",
    top: -8,
  },
  headingText: {
    position: "absolute",
    top: -30,
    fontSize: 11,
    color: "#00e5ff",
    fontWeight: "bold",
    fontFamily: Platform.OS === "ios" ? "Menlo" : "monospace",
  },
  trailContainer: {
    position: "absolute",
    top: "30%",
    left: "20%",
    alignItems: "center",
  },
  trailPath: {
    position: "relative",
    width: 200,
    height: 150,
  },
  trailSegment: {
    position: "absolute",
    height: 3,
    backgroundColor: "#00e5ff",
    borderRadius: 1.5,
    shadowColor: "#00e5ff",
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.6,
    shadowRadius: 4,
  },
  trailLabel: {
    marginTop: 20,
    fontSize: 11,
    color: "#7a8f7e",
    fontFamily: Platform.OS === "ios" ? "Menlo" : "monospace",
    letterSpacing: 1,
    backgroundColor: "rgba(26, 31, 46, 0.8)",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "rgba(0, 229, 255, 0.2)",
  },
  waypointMarker: {
    position: "absolute",
    alignItems: "center",
    padding: 8,
    borderRadius: 20,
  },
  waypointDot: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 2,
    borderColor: "#0a0f1e",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.5,
    shadowRadius: 4,
    elevation: 4,
  },
  waypointIcon: {
    fontSize: 16,
  },
  waypointLabelContainer: {
    marginTop: 6,
    alignItems: "center",
    backgroundColor: "rgba(26, 31, 46, 0.9)",
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "rgba(122, 143, 126, 0.3)",
  },
  waypointName: {
    fontSize: 10,
    color: "#ffffff",
    fontWeight: "bold",
    fontFamily: Platform.OS === "ios" ? "Menlo" : "monospace",
    textTransform: "uppercase",
  },
  waypointDistance: {
    fontSize: 9,
    color: "#7a8f7e",
    fontFamily: Platform.OS === "ios" ? "Menlo" : "monospace",
    marginTop: 2,
  },
  compassContainer: {
    position: "absolute",
    top: 20,
    right: 20,
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: "rgba(26, 31, 46, 0.9)",
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    borderColor: "rgba(0, 229, 255, 0.3)",
  },
  compassText: {
    position: "absolute",
    top: 2,
    fontSize: 12,
    color: "#00e5ff",
    fontWeight: "bold",
  },
  infoBar: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: "rgba(10, 15, 30, 0.95)",
    flexDirection: "row",
    justifyContent: "space-around",
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderTopWidth: 1,
    borderTopColor: "rgba(0, 229, 255, 0.2)",
  },
  infoSection: {
    alignItems: "center",
  },
  infoLabel: {
    fontSize: 9,
    color: "#7a8f7e",
    fontWeight: "bold",
    letterSpacing: 1,
    marginBottom: 4,
    textTransform: "uppercase",
  },
  infoValue: {
    fontSize: 12,
    color: "#00e5ff",
    fontFamily: Platform.OS === "ios" ? "Menlo" : "monospace",
    fontWeight: "bold",
  },
  mapControls: {
    position: "absolute",
    right: 16,
    top: 80,
    backgroundColor: "rgba(26, 31, 46, 0.9)",
    borderRadius: 20,
    borderWidth: 1,
    borderColor: "rgba(0, 229, 255, 0.3)",
    padding: 8,
    alignItems: "center",
  },
  mapButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: "rgba(26, 31, 46, 0.8)",
    alignItems: "center",
    justifyContent: "center",
    marginVertical: 4,
    borderWidth: 1,
    borderColor: "rgba(0, 229, 255, 0.2)",
  },
  centerButton: {
    backgroundColor: "rgba(0, 229, 255, 0.1)",
  },
  mapButtonText: {
    fontSize: 20,
    color: "#00e5ff",
    fontWeight: "bold",
  },
  tapArea: {
    position: "absolute",
    top: 100,
    alignSelf: "center",
    backgroundColor: "rgba(26, 31, 46, 0.9)",
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 25,
    borderWidth: 1,
    borderColor: "rgba(122, 143, 126, 0.3)",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.5,
    shadowRadius: 4,
    elevation: 4,
  },
  tapHint: {
    fontSize: 12,
    color: "#00e5ff",
    fontFamily: Platform.OS === "ios" ? "Menlo" : "monospace",
    letterSpacing: 1,
    fontWeight: "bold",
  },
});
