import { Tabs } from 'expo-router';
import { Map, Navigation, Settings, BarChart3 } from 'lucide-react-native';
import { BlurView } from 'expo-blur';
import { Platform, View } from 'react-native';

export default function TabsLayout() {
  return (
    <Tabs screenOptions={{
      headerShown: false,
      tabBarStyle: {
        position: 'absolute',
        backgroundColor: Platform.OS === 'ios' ? 'transparent' : '#0b0e14',
        borderTopWidth: 0,
        height: 64,
        paddingBottom: 8,
        paddingTop: 8,
      },
      tabBarBackground: () => (
        Platform.OS === 'ios' ? (
          <BlurView intensity={30} style={{ flex: 1 }} tint="dark" />
        ) : null
      ),
      tabBarActiveTintColor: '#00f3ff',
      tabBarInactiveTintColor: '#64748b',
      tabBarLabelStyle: {
        fontSize: 10,
        fontWeight: '900',
        textTransform: 'uppercase',
        letterSpacing: 1,
      }
    }}>
      <Tabs.Screen
        name="map"
        options={{
          title: 'Live',
          tabBarIcon: ({ color }) => <Map size={20} color={color} />,
        }}
      />
      <Tabs.Screen
        name="route"
        options={{
          title: 'Route',
          tabBarIcon: ({ color }) => <Navigation size={20} color={color} />,
        }}
      />
      <Tabs.Screen
        name="analytics"
        options={{
          title: 'Data',
          tabBarIcon: ({ color }) => <BarChart3 size={20} color={color} />,
        }}
      />
      <Tabs.Screen
        name="settings"
        options={{
          title: 'Profile',
          tabBarIcon: ({ color }) => <Settings size={20} color={color} />,
        }}
      />
    </Tabs>
  );
}
