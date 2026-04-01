import React, { useState, useEffect } from 'react';
import { View, StyleSheet, Text, ActivityIndicator, TouchableOpacity, SafeAreaView } from 'react-native';
import MapView, { Marker, PROVIDER_GOOGLE } from 'react-native-maps';
import { Layers, Maximize, LocateFixed, AlertTriangle } from 'lucide-react-native';
import { useAuth } from '../../src/contexts/AuthContext';

export default function MobileMapScreen() {
  const [loading, setLoading] = useState(true);
  const { user } = useAuth();
  
  // Hyderabad Default
  const initialRegion = {
    latitude: 17.3850,
    longitude: 78.4867,
    latitudeDelta: 0.1,
    longitudeDelta: 0.1,
  };

  const darkMapStyle = [
    { elementType: 'geometry', stylers: [{ color: '#1a1f2e' }] },
    { elementType: 'labels.text.stroke', stylers: [{ color: '#1a1f2e' }] },
    { elementType: 'labels.text.fill', stylers: [{ color: '#746855' }] },
    { featureType: 'road', elementType: 'geometry', stylers: [{ color: '#2d3748' }] },
    { featureType: 'water', elementType: 'geometry', stylers: [{ color: '#0f172a' }] },
  ];

  return (
    <View style={styles.container}>
      <MapView
        provider={PROVIDER_GOOGLE}
        style={styles.map}
        customMapStyle={darkMapStyle}
        initialRegion={initialRegion}
        showsTraffic={true}
        onMapReady={() => setLoading(false)}
      >
        <Marker 
          coordinate={{ latitude: 17.3850, longitude: 78.4867 }}
          title="Active Node"
          description="Traffic Density: High"
        />
      </MapView>

      <SafeAreaView style={styles.overlay}>
        <View style={styles.header}>
          <View>
            <Text style={styles.title}>Traffic<Text style={{color: '#00f3ff'}}>Live</Text></Text>
            <Text style={styles.subtitle}>SATELLITE DOWNLINK ACTIVE</Text>
          </View>
          <View style={styles.userBadge}>
            <Text style={styles.userText}>{user?.name?.charAt(0) || 'U'}</Text>
          </View>
        </View>

        <View style={styles.controls}>
          <TouchableOpacity style={styles.controlButton}>
            <Layers size={20} color="white" />
          </TouchableOpacity>
          <TouchableOpacity style={styles.controlButton}>
            <LocateFixed size={20} color="white" />
          </TouchableOpacity>
        </View>

        <View style={styles.metricsContainer}>
          <View style={styles.metricCard}>
            <View style={[styles.statusDot, { backgroundColor: '#ef4444' }]} />
            <Text style={styles.metricLabel}>SEVERE</Text>
            <Text style={styles.metricValue}>12 Nodes</Text>
          </View>
          <View style={styles.metricCard}>
            <View style={[styles.statusDot, { backgroundColor: '#10b981' }]} />
            <Text style={styles.metricLabel}>OPTIMAL</Text>
            <Text style={styles.metricValue}>84% Grid</Text>
          </View>
        </View>
      </SafeAreaView>

      {loading && (
        <View style={styles.loadingOverlay}>
          <ActivityIndicator size="large" color="#00f3ff" />
          <Text style={styles.loadingText}>BOOTING INTELLIGENCE GRID...</Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0b0e14',
  },
  map: {
    ...StyleSheet.absoluteFillObject,
  },
  overlay: {
    flex: 1,
    padding: 20,
    justifyContent: 'space-between',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  title: {
    fontSize: 24,
    fontWeight: '900',
    color: 'white',
    letterSpacing: -0.5,
  },
  subtitle: {
    fontSize: 10,
    fontWeight: '900',
    color: '#64748b',
    letterSpacing: 2,
  },
  userBadge: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255,255,255,0.05)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.1)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  userText: {
    color: 'white',
    fontWeight: '900',
  },
  controls: {
    position: 'absolute',
    right: 20,
    top: 150,
    gap: 12,
  },
  controlButton: {
    width: 44,
    height: 44,
    borderRadius: 12,
    backgroundColor: 'rgba(11, 14, 20, 0.9)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.1)',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 4,
  },
  metricsContainer: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 80,
  },
  metricCard: {
    flex: 1,
    backgroundColor: 'rgba(11, 14, 20, 0.9)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.1)',
    borderRadius: 16,
    padding: 12,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  statusDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
  },
  metricLabel: {
    fontSize: 8,
    fontWeight: '900',
    color: '#64748b',
    letterSpacing: 1,
  },
  metricValue: {
    fontSize: 12,
    fontWeight: '700',
    color: 'white',
  },
  loadingOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: '#0b0e14',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 16,
  },
  loadingText: {
    color: '#00f3ff',
    fontSize: 10,
    fontWeight: '900',
    letterSpacing: 4,
  }
});
