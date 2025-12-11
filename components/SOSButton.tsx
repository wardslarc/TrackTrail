import React, { useEffect, useRef, useState } from 'react';
import { TouchableOpacity, Text, StyleSheet, Animated, Alert, View, Platform } from 'react-native';

interface SOSButtonProps {
  onActivate: () => void;
}

export default function SOSButton({ onActivate }: SOSButtonProps) {
  const [isPressed, setIsPressed] = useState(false);
  const breatheAnim = useRef(new Animated.Value(1)).current;
  const pressTimer = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    // Breathing animation
    Animated.loop(
      Animated.sequence([
        Animated.timing(breatheAnim, {
          toValue: 1.05,
          duration: 1500,
          useNativeDriver: true,
        }),
        Animated.timing(breatheAnim, {
          toValue: 1,
          duration: 1500,
          useNativeDriver: true,
        }),
      ])
    ).start();
  }, []);

  const handlePressIn = () => {
    setIsPressed(true);
    pressTimer.current = setTimeout(() => {
      Alert.alert(
        'Emergency SOS Activated',
        'Emergency contacts have been notified with your location.',
        [{ text: 'OK', onPress: () => setIsPressed(false) }]
      );
      onActivate();
    }, 3000);
  };

  const handlePressOut = () => {
    if (pressTimer.current) {
      clearTimeout(pressTimer.current);
      pressTimer.current = null;
    }
    setIsPressed(false);
  };

  return (
    <Animated.View
      style={[
        styles.container,
        { transform: [{ scale: breatheAnim }] },
      ]}
    >
      <TouchableOpacity
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
        activeOpacity={0.9}
      >
        <View style={styles.blurContainer}>
          <Text style={[styles.text, isPressed && styles.textPressed]}>SOS</Text>
        </View>
      </TouchableOpacity>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    bottom: 24,
    right: 24,
    borderRadius: 32,
    overflow: 'hidden',
    borderWidth: 2,
    borderColor: '#ff6b35',
    shadowColor: '#ff6b35',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.5,
    shadowRadius: 12,
    elevation: 8,
  },
  blurContainer: {
    width: 64,
    height: 64,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(255, 107, 53, 0.2)',
  },
  text: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#ff6b35',
    letterSpacing: 2,
    fontFamily: Platform.OS === 'ios' ? 'Menlo' : 'monospace',
  },
  textPressed: {
    color: '#ffffff',
  },
});
