import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Platform } from 'react-native';
import { TrailStats } from '@/types/trail';

interface StatsPanelProps {
  stats: TrailStats;
  isExpanded: boolean;
  onToggle: () => void;
}

export default function StatsPanel({ stats, isExpanded, onToggle }: StatsPanelProps) {
  const formatDuration = (seconds: number) => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = Math.floor(seconds % 60);
    return `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const formatDistance = (meters: number) => {
    if (meters < 1000) {
      return `${meters.toFixed(0)}m`;
    }
    return `${(meters / 1000).toFixed(2)}km`;
  };

  return (
    <View style={[styles.container, isExpanded && styles.expanded]}>
      <TouchableOpacity onPress={onToggle} activeOpacity={0.9}>
        <View style={styles.blurContainer}>
          <View style={styles.handle} />
          
          {isExpanded && (
            <View style={styles.content}>
              <View style={styles.statRow}>
                <Text style={styles.label}>DISTANCE</Text>
                <Text style={styles.value}>{formatDistance(stats.distance)}</Text>
              </View>
              
              <View style={styles.statRow}>
                <Text style={styles.label}>DURATION</Text>
                <Text style={styles.value}>{formatDuration(stats.duration)}</Text>
              </View>
              
              <View style={styles.statRow}>
                <Text style={styles.label}>ELEVATION</Text>
                <Text style={styles.value}>{stats.elevation.toFixed(0)}m</Text>
              </View>
              
              <View style={styles.statRow}>
                <Text style={styles.label}>SPEED</Text>
                <Text style={styles.value}>{stats.speed.toFixed(1)} km/h</Text>
              </View>
              
              <View style={styles.statRow}>
                <Text style={styles.label}>EST. RETURN</Text>
                <Text style={styles.value}>{formatDuration(stats.estimatedReturnTime)}</Text>
              </View>
            </View>
          )}
        </View>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: 'rgba(0, 229, 255, 0.3)',
    borderBottomWidth: 0,
  },
  expanded: {
    // Additional styles when expanded
  },
  blurContainer: {
    paddingTop: 12,
    paddingBottom: 32,
    paddingHorizontal: 24,
    backgroundColor: 'rgba(26, 31, 46, 0.95)',
  },
  handle: {
    width: 48,
    height: 4,
    backgroundColor: '#7a8f7e',
    borderRadius: 2,
    alignSelf: 'center',
    marginBottom: 16,
  },
  content: {
    gap: 16,
  },
  statRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  label: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#7a8f7e',
    letterSpacing: 1,
    fontFamily: Platform.OS === 'ios' ? 'Menlo' : 'monospace',
  },
  value: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#00e5ff',
    fontFamily: Platform.OS === 'ios' ? 'Menlo' : 'monospace',
  },
});
