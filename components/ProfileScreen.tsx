import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Dimensions,
} from 'react-native';
import { User, SavedTrail } from '@/types/user';
import { User as UserIcon, LogOut, MapPin, Clock, TrendingUp } from 'lucide-react-native';

const { width } = Dimensions.get('window');

interface ProfileScreenProps {
  user: User;
  savedTrails: SavedTrail[];
  onLogout: () => void;
  onClose: () => void;
}

export default function ProfileScreen({
  user,
  savedTrails,
  onLogout,
  onClose,
}: ProfileScreenProps) {
  const formatDuration = (seconds: number) => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    return `${hours}h ${minutes}m`;
  };

  const formatDistance = (meters: number) => {
    return `${(meters / 1000).toFixed(2)} km`;
  };

  const formatDate = (timestamp: number) => {
    return new Date(timestamp).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  };

  const totalDistance = savedTrails.reduce((sum, trail) => sum + trail.distance, 0);
  const totalDuration = savedTrails.reduce((sum, trail) => sum + trail.duration, 0);

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={onClose} style={styles.closeButton}>
          <Text style={styles.closeButtonText}>✕</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>PROFILE</Text>
        <View style={styles.placeholder} />
      </View>

      <ScrollView style={styles.content}>
        {/* User Info */}
        <View style={styles.userCard}>
          <View style={styles.avatarContainer}>
            <UserIcon size={48} color="#00e5ff" />
          </View>
          <Text style={styles.userName}>{user.name}</Text>
          <Text style={styles.userEmail}>{user.email}</Text>
        </View>

        {/* Stats */}
        <View style={styles.statsContainer}>
          <View style={styles.statBox}>
            <MapPin size={24} color="#00e5ff" />
            <Text style={styles.statValue}>{savedTrails.length}</Text>
            <Text style={styles.statLabel}>TRAILS</Text>
          </View>

          <View style={styles.statBox}>
            <TrendingUp size={24} color="#00e5ff" />
            <Text style={styles.statValue}>{formatDistance(totalDistance)}</Text>
            <Text style={styles.statLabel}>DISTANCE</Text>
          </View>

          <View style={styles.statBox}>
            <Clock size={24} color="#00e5ff" />
            <Text style={styles.statValue}>{formatDuration(totalDuration)}</Text>
            <Text style={styles.statLabel}>TIME</Text>
          </View>
        </View>

        {/* Recorded Trails */}
        <View style={styles.trailsSection}>
          <Text style={styles.sectionTitle}>RECORDED TRAILS</Text>

          {savedTrails.length === 0 ? (
            <View style={styles.emptyState}>
              <MapPin size={48} color="rgba(122, 143, 126, 0.3)" />
              <Text style={styles.emptyStateText}>No trails recorded yet</Text>
              <Text style={styles.emptyStateSubtext}>
                Start recording your first trail to see it here
              </Text>
            </View>
          ) : (
            savedTrails.map((trail) => (
              <View key={trail.id} style={styles.trailCard}>
                <View style={styles.trailHeader}>
                  <Text style={styles.trailName}>{trail.name}</Text>
                  <Text style={styles.trailDate}>{formatDate(trail.date)}</Text>
                </View>
                <View style={styles.trailStats}>
                  <View style={styles.trailStat}>
                    <Text style={styles.trailStatLabel}>Distance</Text>
                    <Text style={styles.trailStatValue}>
                      {formatDistance(trail.distance)}
                    </Text>
                  </View>
                  <View style={styles.trailStat}>
                    <Text style={styles.trailStatLabel}>Duration</Text>
                    <Text style={styles.trailStatValue}>
                      {formatDuration(trail.duration)}
                    </Text>
                  </View>
                  <View style={styles.trailStat}>
                    <Text style={styles.trailStatLabel}>Points</Text>
                    <Text style={styles.trailStatValue}>{trail.points}</Text>
                  </View>
                </View>
              </View>
            ))
          )}
        </View>

        {/* Logout Button */}
        <TouchableOpacity style={styles.logoutButton} onPress={onLogout}>
          <LogOut size={20} color="#ff6b35" />
          <Text style={styles.logoutButtonText}>LOGOUT</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1a1f2e',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: 60,
    paddingBottom: 20,
    paddingHorizontal: 24,
    backgroundColor: '#7a8f7e',
  },
  closeButton: {
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
  closeButtonText: {
    fontSize: 24,
    color: '#1a1f2e',
    fontWeight: 'bold',
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1a1f2e',
    letterSpacing: 2,
  },
  placeholder: {
    width: 40,
  },
  content: {
    flex: 1,
  },
  userCard: {
    alignItems: 'center',
    padding: 32,
    margin: 24,
    backgroundColor: 'rgba(26, 31, 46, 0.8)',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: 'rgba(0, 229, 255, 0.3)',
  },
  avatarContainer: {
    width: 96,
    height: 96,
    borderRadius: 48,
    backgroundColor: 'rgba(0, 229, 255, 0.1)',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
    borderWidth: 2,
    borderColor: '#00e5ff',
  },
  userName: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#00e5ff',
    marginBottom: 4,
  },
  userEmail: {
    fontSize: 14,
    color: '#7a8f7e',
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 24,
    marginBottom: 32,
  },
  statBox: {
    flex: 1,
    alignItems: 'center',
    padding: 16,
    marginHorizontal: 4,
    backgroundColor: 'rgba(26, 31, 46, 0.8)',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: 'rgba(0, 229, 255, 0.3)',
  },
  statValue: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#00e5ff',
    marginTop: 8,
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 10,
    color: '#7a8f7e',
    letterSpacing: 1,
  },
  trailsSection: {
    paddingHorizontal: 24,
    marginBottom: 32,
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#7a8f7e',
    letterSpacing: 1.5,
    marginBottom: 16,
  },
  emptyState: {
    alignItems: 'center',
    padding: 48,
    backgroundColor: 'rgba(26, 31, 46, 0.8)',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: 'rgba(122, 143, 126, 0.3)',
  },
  emptyStateText: {
    fontSize: 16,
    color: '#7a8f7e',
    marginTop: 16,
    marginBottom: 8,
  },
  emptyStateSubtext: {
    fontSize: 12,
    color: 'rgba(122, 143, 126, 0.6)',
    textAlign: 'center',
  },
  trailCard: {
    padding: 16,
    marginBottom: 12,
    backgroundColor: 'rgba(26, 31, 46, 0.8)',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: 'rgba(0, 229, 255, 0.3)',
  },
  trailHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  trailName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#00e5ff',
  },
  trailDate: {
    fontSize: 12,
    color: '#7a8f7e',
  },
  trailStats: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  trailStat: {
    flex: 1,
  },
  trailStatLabel: {
    fontSize: 10,
    color: '#7a8f7e',
    marginBottom: 4,
  },
  trailStatValue: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#00e5ff',
    fontFamily: 'monospace',
  },
  logoutButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 16,
    marginHorizontal: 24,
    marginBottom: 48,
    backgroundColor: 'rgba(255, 107, 53, 0.1)',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#ff6b35',
  },
  logoutButtonText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#ff6b35',
    marginLeft: 8,
    letterSpacing: 1.5,
  },
});
