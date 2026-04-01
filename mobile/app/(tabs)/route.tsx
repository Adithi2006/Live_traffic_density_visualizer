import React, { useState } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity, ScrollView, SafeAreaView, ActivityIndicator } from 'react-native';
import { Navigation, MapPin, Clock, ArrowRight, Activity, Car, Bike, Truck } from 'lucide-react-native';
import axios from 'axios';
import { LinearGradient } from 'expo-linear-gradient';

const API_URL = 'http://172.168.0.56:5000/api';

export default function RoutePlannerScreen() {
  const [origin, setOrigin] = useState('');
  const [destination, setDestination] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null as any);
  const [error, setError] = useState('');

  const calculateRoute = async () => {
    if (!origin || !destination) return;
    setLoading(true);
    setError('');
    try {
      const res = await axios.post(`${API_URL}/route/calculate`, { origin, destination });
      setResult(res.data);
    } catch (err: any) {
      setError('Route calculation failed. Verify backend is running.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.header}>
          <Text style={styles.title}>Route <Text style={{color: '#9d00ff'}}>Planner</Text></Text>
          <Text style={styles.subtitle}>HIGH-PRECISION DISTANCE ENGINE</Text>
        </View>

        <View style={styles.card}>
          <View style={styles.inputGroup}>
            <View style={styles.inputRow}>
              <View style={[styles.dot, { backgroundColor: '#10b981' }]} />
              <TextInput
                style={styles.input}
                placeholder="Enter origin node..."
                placeholderTextColor="#475569"
                value={origin}
                onChangeText={setOrigin}
              />
            </View>
            <View style={styles.line} />
            <View style={styles.inputRow}>
              <View style={[styles.dot, { backgroundColor: '#ef4444' }]} />
              <TextInput
                style={styles.input}
                placeholder="Enter target node..."
                placeholderTextColor="#475569"
                value={destination}
                onChangeText={setDestination}
              />
            </View>
          </View>

          <TouchableOpacity 
            style={styles.button} 
            onPress={calculateRoute}
            disabled={loading}
          >
            <LinearGradient
              colors={['#00f3ff', '#9d00ff']}
              style={styles.gradient}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
            >
              {loading ? (
                <ActivityIndicator color="white" />
              ) : (
                <View style={styles.buttonInner}>
                  <Navigation size={18} color="white" />
                  <Text style={styles.buttonText}>CALCULATE TRAJECTORY</Text>
                </View>
              )}
            </LinearGradient>
          </TouchableOpacity>
        </View>

        {error ? <Text style={styles.errorText}>{error}</Text> : null}

        {result && (
          <View style={styles.resultsContainer}>
            <View style={styles.resultHeader}>
                <Activity size={16} color="#00f3ff" />
                <Text style={styles.resultHeaderText}>REAL-TIME ANALYSIS</Text>
            </View>
            
            {result.routes.map((route: any, index: number) => (
              <View key={index} style={styles.routeCard}>
                <View style={styles.routeMain}>
                  <View style={styles.iconBox}>
                    <Text style={{fontSize: 24}}>{route.icon}</Text>
                  </View>
                  <View style={{flex: 1}}>
                    <Text style={styles.routeTitle}>{route.label}</Text>
                    <Text style={styles.routeVia}>via {route.via}</Text>
                  </View>
                </View>
                
                <View style={styles.statsRow}>
                  <View style={styles.stat}>
                    <Text style={styles.statLabel}>DISTANCE</Text>
                    <Text style={styles.statValue}>{route.distance}</Text>
                  </View>
                  <View style={styles.stat}>
                    <Text style={styles.statLabel}>DURATION</Text>
                    <View style={styles.timeValue}>
                      <Clock size={12} color="#00f3ff" style={{marginRight: 4}} />
                      <Text style={styles.statValue}>{route.time}</Text>
                    </View>
                  </View>
                  <View style={styles.stat}>
                    <Text style={styles.statLabel}>TRAFFIC</Text>
                    <Text style={[styles.statValue, { color: route.traffic === 'Heavy' ? '#ef4444' : route.traffic === 'Medium' ? '#eab308' : '#10b981' }]}>
                      {route.traffic.toUpperCase()}
                    </Text>
                  </View>
                </View>
              </View>
            ))}
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0b0e14',
  },
  scrollContent: {
    padding: 24,
    paddingBottom: 100,
  },
  header: {
    marginBottom: 32,
    marginTop: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: '900',
    color: 'white',
    letterSpacing: -1,
  },
  subtitle: {
    fontSize: 10,
    fontWeight: '900',
    color: '#64748b',
    letterSpacing: 3,
    marginTop: 4,
  },
  card: {
    backgroundColor: 'rgba(255,255,255,0.03)',
    borderRadius: 24,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.08)',
    padding: 20,
    gap: 20,
  },
  inputGroup: {
    backgroundColor: 'rgba(255,255,255,0.02)',
    borderRadius: 16,
    padding: 4,
  },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    height: 56,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginRight: 16,
  },
  line: {
    height: 1,
    backgroundColor: 'rgba(255,255,255,0.05)',
    marginLeft: 40,
  },
  input: {
    flex: 1,
    color: 'white',
    fontSize: 14,
    fontWeight: '600',
  },
  button: {
    height: 56,
    borderRadius: 16,
    overflow: 'hidden',
  },
  gradient: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  buttonInner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  buttonText: {
    color: 'white',
    fontSize: 11,
    fontWeight: '900',
    letterSpacing: 2,
  },
  errorText: {
    color: '#ef4444',
    fontSize: 12,
    fontWeight: '700',
    textAlign: 'center',
    marginTop: 16,
  },
  resultsContainer: {
    marginTop: 32,
    gap: 16,
  },
  resultHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 8,
  },
  resultHeaderText: {
    fontSize: 10,
    fontWeight: '900',
    color: '#64748b',
    letterSpacing: 2,
  },
  routeCard: {
    backgroundColor: 'rgba(255,255,255,0.03)',
    borderRadius: 20,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.05)',
    padding: 16,
    gap: 20,
  },
  routeMain: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
  },
  iconBox: {
    width: 48,
    height: 48,
    borderRadius: 12,
    backgroundColor: 'rgba(255,255,255,0.05)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  routeTitle: {
    color: 'white',
    fontSize: 16,
    fontWeight: '800',
    textTransform: 'uppercase',
  },
  routeVia: {
    color: '#64748b',
    fontSize: 12,
    fontWeight: '600',
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: 'rgba(255,255,255,0.05)',
  },
  stat: {
    gap: 4,
  },
  statLabel: {
    fontSize: 8,
    fontWeight: '900',
    color: '#475569',
    letterSpacing: 1,
  },
  statValue: {
    color: 'white',
    fontSize: 14,
    fontWeight: '800',
  },
  timeValue: {
    flexDirection: 'row',
    alignItems: 'center',
  }
});
