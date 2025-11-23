import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Image, StyleSheet, View } from 'react-native';
import HomeScreen from '../screens/HomeScreen';
import ProfileScreen from '../screens/ProfileScreen';
import SettingsScreen from '../screens/SettingsScreen';
import CartScreen from '../screens/CartScreen'
import { SCREENS } from '../constants/screens';
import { useColors } from '../constants/colors';

const Tab = createBottomTabNavigator();

export default function AppTabs() {
          const colors = useColors();

const styles = StyleSheet.create({
  tabBar: { backgroundColor: '#fff', borderTopWidth: 0, elevation: 8 },
  icon: { width: 24, height: 24, tintColor: '#888' },
  activeIcon: { backgroundColor: colors.lightGray, borderRadius: 12, padding: 4 },
});


function TabIcon({ source, focused }: { source: any; focused: boolean }) {
  return (
    <View style={focused ? styles.activeIcon : null}>
      <Image source={source} style={styles.icon} />
    </View>
  );
}

  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: '#888',
        tabBarStyle: styles.tabBar,
      }}>
      <Tab.Screen
        name={SCREENS.Home}
        component={HomeScreen}
        options={{
          tabBarIcon: ({ focused }) => (
            <TabIcon source={require('../assets/images/home.png')} focused={focused} />
          ),
        }}
      />
      <Tab.Screen
          name="Cart"
          component={CartScreen}
          options={{
            tabBarLabel: 'Кошик',
            tabBarIcon: ({ color }) => (
              <View style={{ position: 'relative' }}>
                <Image source={require('../assets/images/home.png')} style={{ width: 24, height: 24, tintColor: color }} />
              </View>
            ),
          }}
        />
      <Tab.Screen
        name={SCREENS.Profile}
        component={ProfileScreen}
        options={{
          tabBarIcon: ({ focused }) => (
            <TabIcon source={require('../assets/images/user.png')} focused={focused} />
          ),
        }}
      />
      <Tab.Screen
        name={SCREENS.Settings}
        component={SettingsScreen}
        options={{
          tabBarIcon: ({ focused }) => (
            <TabIcon source={require('../assets/images/settings.png')} focused={focused} />
          ),
        }}
      />
    </Tab.Navigator>
  );
}
