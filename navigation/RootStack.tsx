import { createNativeStackNavigator } from '@react-navigation/native-stack';
import LoginScreen from '../screens/LoginScreen';
import CodeVerificationScreen from '../screens/CodeVerificationScreen';
import AppTabs from './AppTabs';
import { SCREENS } from '../constants/screens';
import ServiceDetailsScreen from '../screens/ServiceDetailsScreen';

const Stack = createNativeStackNavigator();

export default function RootStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name={SCREENS.Login} component={LoginScreen} />
      <Stack.Screen
        name={SCREENS.CodeVerification}
        component={CodeVerificationScreen}
      />

      <Stack.Screen name="AppTabs" component={AppTabs} />
      <Stack.Screen name={SCREENS.ServiceDetails} component={ServiceDetailsScreen} />
    </Stack.Navigator>
  );
}