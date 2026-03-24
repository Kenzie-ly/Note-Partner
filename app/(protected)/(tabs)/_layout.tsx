import { MaterialCommunityIcons } from '@expo/vector-icons';
import { Tabs } from 'expo-router';
import { useColorScheme } from 'react-native';
import HapticTab from '../../../components/haptic-tab';
import Colors from '../../../constants/Colors';

export default function TabLayout() {
  const colorScheme = useColorScheme();

  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: Colors[colorScheme ?? 'light'].tint,
        tabBarButton: HapticTab,
        tabBarStyle: {backgroundColor:"black"},
        tabBarHideOnKeyboard: true
      }}>
      <Tabs.Screen
        name="index"
        options={{
          title: 'Scratch',
          tabBarIcon: () => <MaterialCommunityIcons size={28} name="home" color={"#6366F1"}  />, // Updated Icon
          headerShown:false,
          tabBarActiveTintColor: '#6366F1',   // Active text & icon color
          tabBarInactiveTintColor: '#2563EB'
        }}
      />
    </Tabs>
  );
}
