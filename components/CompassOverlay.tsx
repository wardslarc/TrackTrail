import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, Platform } from 'react-native';
import * as Location from 'expo-location';

export default function CompassOverlay() {
  const [heading, setHeading] = useState<number>(0);

  useEffect(() => {
    let subscription: { remove: () => void } | undefined;

    (async () => {
      if (Platform.OS !== 'web') {
        const { status } = await Location.requestForegroundPermissionsAsync();
        if (status === 'granted') {
          subscription = await Location.watchHeadingAsync((headingData) => {
            setHeading(Math.round(headingData.trueHeading));
          });
        }
      }
    })();

    return () => {
      subscription?.remove();
    };
  }, []);

  const getDirection = (degrees: number) => {
    const directions = ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW'];
    const index = Math.round(degrees / 45) % 8;
    return directions[index];
  };

  return (
    <View style={styles.container}>
      <View style={styles.blurContainer}>
        <View style={styles.content}>
          <Text style={styles.direction}>{getDirection(heading)}</Text>
          <Text style={styles.degrees}>{heading}°</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    top: 60,
    right: 24,
    borderRadius: 12,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: 'rgba(0, 229, 255, 0.3)',
  },
  blurContainer: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: 'rgba(26, 31, 46, 0.9)',
  },
  content: {
    alignItems: 'center',
  },
  direction: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#00e5ff',
    fontFamily: Platform.OS === 'ios' ? 'Menlo' : 'monospace',
  },
  degrees: {
    fontSize: 14,
    color: '#7a8f7e',
    marginTop: 4,
    fontFamily: Platform.OS === 'ios' ? 'Menlo' : 'monospace',
  },
});
