import React, { useState, useEffect } from 'react';
import { View, StyleSheet, TouchableOpacity, Alert } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import * as Location from 'expo-location';
import MapViewComponent from '@/components/MapView';
import CompassOverlay from '@/components/CompassOverlay';
import RecordingButton from '@/components/RecordingButton';
import StatsPanel from '@/components/StatsPanel';
import SOSButton from '@/components/SOSButton';
import WaypointModal from '@/components/WaypointModal';
import LandingPage from '@/components/LandingPage';
import AuthScreen from '@/components/AuthScreen';
import ProfileScreen from '@/components/ProfileScreen';
import { TrailPoint, Waypoint, TrailStats } from '@/types/trail';
import { User, SavedTrail } from '@/types/user';
import { RotateCcw } from 'lucide-react-native';

export default function HomeScreen() {
  const [user, setUser] = useState<User | null>(null);
  const [showProfile, setShowProfile] = useState(false);
  const [savedTrails, setSavedTrails] = useState<SavedTrail[]>([]);
  const [showLanding, setShowLanding] = useState(true);
  const [isRecording, setIsRecording] = useState(false);
  const [trail, setTrail] = useState<TrailPoint[]>([]);
  const [waypoints, setWaypoints] = useState<Waypoint[]>([]);
  const [isPanelExpanded, setIsPanelExpanded] = useState(false);
  const [isWaypointModalVisible, setIsWaypointModalVisible] = useState(false);
  const [selectedCoordinate, setSelectedCoordinate] = useState<{
    latitude: number;
    longitude: number;
  } | null>(null);
  const [startTime, setStartTime] = useState<number>(0);
  const [currentTime, setCurrentTime] = useState<number>(0);
  const [stats, setStats] = useState<TrailStats>({
    distance: 0,
    duration: 0,
    elevation: 0,
    speed: 0,
    estimatedReturnTime: 0,
  });

  // Request location permissions on mount
  useEffect(() => {
    (async () => {
      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') {
        Alert.alert(
          'Permission Required',
          'Location permission is required for TrackTrail to function.'
        );
      }
    })();
  }, []);

  // Timer for recording
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isRecording) {
      interval = setInterval(() => {
        setCurrentTime(Date.now());
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isRecording]);

  // Record trail points
  useEffect(() => {
    let subscription: Location.LocationSubscription;

    if (isRecording) {
      (async () => {
        subscription = await Location.watchPositionAsync(
          {
            accuracy: Location.Accuracy.BestForNavigation,
            timeInterval: 10000,
            distanceInterval: 10,
          },
          (location) => {
            const newPoint: TrailPoint = {
              latitude: location.coords.latitude,
              longitude: location.coords.longitude,
              timestamp: location.timestamp,
              altitude: location.coords.altitude || undefined,
              speed: location.coords.speed || undefined,
            };
            setTrail((prev) => [...prev, newPoint]);
          }
        );
      })();
    }

    return () => {
      subscription?.remove();
    };
  }, [isRecording]);

  // Calculate stats
  useEffect(() => {
    if (trail.length > 1) {
      let totalDistance = 0;
      let maxElevation = 0;

      for (let i = 1; i < trail.length; i++) {
        const prev = trail[i - 1];
        const curr = trail[i];

        const R = 6371e3;
        const φ1 = (prev.latitude * Math.PI) / 180;
        const φ2 = (curr.latitude * Math.PI) / 180;
        const Δφ = ((curr.latitude - prev.latitude) * Math.PI) / 180;
        const Δλ = ((curr.longitude - prev.longitude) * Math.PI) / 180;

        const a =
          Math.sin(Δφ / 2) * Math.sin(Δφ / 2) +
          Math.cos(φ1) * Math.cos(φ2) * Math.sin(Δλ / 2) * Math.sin(Δλ / 2);
        const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
        const distance = R * c;

        totalDistance += distance;

        if (curr.altitude && curr.altitude > maxElevation) {
          maxElevation = curr.altitude;
        }
      }

      const duration = isRecording ? (currentTime - startTime) / 1000 : 0;
      const speed = duration > 0 ? (totalDistance / duration) * 3.6 : 0;
      const estimatedReturnTime = speed > 0 ? (totalDistance / (speed / 3.6)) : 0;

      setStats({
        distance: totalDistance,
        duration,
        elevation: maxElevation,
        speed,
        estimatedReturnTime,
      });
    }
  }, [trail, currentTime, isRecording, startTime]);

  const handleRecordingToggle = () => {
    if (!isRecording) {
      setStartTime(Date.now());
      setCurrentTime(Date.now());
      setTrail([]);
    } else {
      // Save trail when stopping recording
      if (trail.length > 0) {
        const newTrail: SavedTrail = {
          id: Date.now().toString(),
          name: `Trail ${new Date().toLocaleDateString()}`,
          date: Date.now(),
          distance: stats.distance,
          duration: stats.duration,
          points: trail.length,
        };
        setSavedTrails((prev) => [newTrail, ...prev]);
        Alert.alert('Trail Saved', 'Your trail has been saved to your profile!');
      }
    }
    setIsRecording(!isRecording);
  };

  const handleMapPress = (coordinate: { latitude: number; longitude: number }) => {
    setSelectedCoordinate(coordinate);
    setIsWaypointModalVisible(true);
  };

  const handleSaveWaypoint = (name: string, notes: string) => {
    if (selectedCoordinate) {
      const newWaypoint: Waypoint = {
        id: Date.now().toString(),
        latitude: selectedCoordinate.latitude,
        longitude: selectedCoordinate.longitude,
        name,
        notes,
        timestamp: Date.now(),
      };
      setWaypoints((prev) => [...prev, newWaypoint]);
    }
  };

  const handleWaypointPress = (waypoint: Waypoint) => {
    Alert.alert(
      waypoint.name,
      waypoint.notes || 'No notes',
      [{ text: 'OK' }]
    );
  };

  const handleSOSActivate = async () => {
    const location = await Location.getCurrentPositionAsync({
      accuracy: Location.Accuracy.BestForNavigation,
    });
    console.log('SOS activated at:', location.coords);
  };

  const handleStartTrail = () => {
    setShowLanding(false);
    handleRecordingToggle();
  };

  const handleOfflineMaps = () => {
    Alert.alert('Offline Maps', 'Offline maps feature coming soon!');
  };

  const handleFindPath = () => {
    Alert.alert('Find Path', 'Path finding feature coming soon!');
  };

  const handleEmergencySOS = () => {
    handleSOSActivate();
  };

  const handleLogin = (loggedInUser: User) => {
    setUser(loggedInUser);
  };

  const handleLogout = () => {
    setUser(null);
    setShowProfile(false);
    setShowLanding(true);
    setSavedTrails([]);
    Alert.alert('Logged Out', 'You have been logged out successfully');
  };

  const handleProfile = () => {
    setShowProfile(true);
  };

  // Show auth screen if not logged in
  if (!user) {
    return (
      <View style={styles.container}>
        <StatusBar style="light" />
        <AuthScreen onLogin={handleLogin} />
      </View>
    );
  }

  // Show profile screen
  if (showProfile) {
    return (
      <View style={styles.container}>
        <StatusBar style="light" />
        <ProfileScreen
          user={user}
          savedTrails={savedTrails}
          onLogout={handleLogout}
          onClose={() => setShowProfile(false)}
        />
      </View>
    );
  }

  if (showLanding) {
    return (
      <View style={styles.container}>
        <StatusBar style="light" />
        <LandingPage
          onStartTrail={handleStartTrail}
          onOfflineMaps={handleOfflineMaps}
          onFindPath={handleFindPath}
          onEmergencySOS={handleEmergencySOS}
          onProfile={handleProfile}
        />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <StatusBar style="light" />
      
      <MapViewComponent
        trail={trail}
        waypoints={waypoints}
        onMapPress={handleMapPress}
        onWaypointPress={handleWaypointPress}
        followUser={!isPanelExpanded}
      />

      <CompassOverlay />

      <TouchableOpacity style={styles.recenterButton}>
        <RotateCcw size={24} color="#00e5ff" />
      </TouchableOpacity>

      <RecordingButton
        isRecording={isRecording}
        onPress={handleRecordingToggle}
      />

      <StatsPanel
        stats={stats}
        isExpanded={isPanelExpanded}
        onToggle={() => setIsPanelExpanded(!isPanelExpanded)}
      />

      <SOSButton onActivate={handleSOSActivate} />

      <WaypointModal
        visible={isWaypointModalVisible}
        onClose={() => setIsWaypointModalVisible(false)}
        onSave={handleSaveWaypoint}
        coordinate={selectedCoordinate || undefined}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1a1f2e',
  },
  recenterButton: {
    position: 'absolute',
    top: 60,
    left: 24,
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: 'rgba(26, 31, 46, 0.8)',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: 'rgba(0, 229, 255, 0.3)',
  },
});
