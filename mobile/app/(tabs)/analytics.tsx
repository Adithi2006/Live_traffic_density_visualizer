import React from 'react';
import { View, Text, StyleSheet, SafeAreaView, ScrollView } from 'react-native';
import { BarChart3, TrendingUp, Activity, PieChart } from 'lucide-react-native';
import { LinearGradient } from 'expo-linear-gradient';

export default function AnalyticsScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.header}>
          <Text style={styles.title}>Traffic <Text style={{color: '#00f3ff'}}>Data</Text></Text>
          <Text style={styles.subtitle}>ANALYTICAL INTELLIGENCE DASHBOARD</Text>
        </View>

        <View style={styles.grid}>
          {[
            { label: 'AVERAGE VELOCITY', value: '42 km/h', icon: TrendingUp, color: '#00f3ff' },
            { label: 'ACTIVE INCIDENTS', value: '08 Critical', icon: Activity, color: '#ef4444' },
            { label: 'NETWORK UPTIME', value: '99.98%', icon: PieChart, color: '#10b981' },
            { label: 'PROCESSED NODES', value: '14,204', icon: BarChart3, color: '#9d00ff' },
          ].map((stat, i) => (
            <View key={i} style={styles.card}>
              <View style={[styles.iconBox, { backgroundColor: stat.color + '10' }]}>
                <stat.icon size={20} color={stat.color} />
              </View>
              <Text style={styles.cardLabel}>{stat.label}</Text>
              <Text style={styles.cardValue}>{stat.value}</Text>
            </View>
          ))}
        </View>

        <View style={styles.largeCard}>
           <Text style={styles.largeCardTitle}>CONGESTION FORECAST</Text>
           <View style={styles.chartPlaceholder}>
              <View style={styles.barGroup}>
                {[60, 40, 80, 50, 90, 30].map((h, i) => (
                  <LinearGradient
                    key={i}
                    colors={['#00f3ff', '#9d00ff']}
                    style={[styles.bar, { height: h }]}
                  />
                ))}
              </View>
           </View>
           <Text style={styles.chartFooter}>REAL-TIME TREND ANALYSIS FOR HYDERABAD METRO</Text>
        </View>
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
    letterSpacing: 2,
    marginTop: 4,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  card: {
    width: '48%',
    backgroundColor: 'rgba(255,255,255,0.03)',
    borderRadius: 20,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.05)',
    padding: 16,
    gap: 12,
  },
  iconBox: {
    width: 36,
    height: 36,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
  cardLabel: {
    fontSize: 8,
    fontWeight: '900',
    color: '#475569',
    letterSpacing: 1,
  },
  cardValue: {
    fontSize: 18,
    fontWeight: '900',
    color: 'white',
  },
  largeCard: {
    marginTop: 24,
    backgroundColor: 'rgba(255,255,255,0.03)',
    borderRadius: 24,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.05)',
    padding: 24,
  },
  largeCardTitle: {
    fontSize: 10,
    fontWeight: '900',
    color: '#64748b',
    letterSpacing: 2,
    marginBottom: 24,
  },
  chartPlaceholder: {
    height: 120,
    justifyContent: 'flex-end',
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255,255,255,0.05)',
    paddingBottom: 8,
    marginBottom: 16,
  },
  barGroup: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    paddingHorizontal: 8,
  },
  bar: {
    width: 30,
    borderRadius: 6,
  },
  chartFooter: {
    fontSize: 9,
    fontWeight: '900',
    color: '#334155',
    textAlign: 'center',
    letterSpacing: 1,
  }
});
