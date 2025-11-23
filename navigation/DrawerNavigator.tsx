import { createDrawerNavigator } from '@react-navigation/drawer';
import AppTabs from './AppTabs';
import { SCREENS } from '../constants/screens';
import HelpScreen from '../screens/HelpScreen';
import ContactsScreen from '../screens/ContactsScreen';

const Drawer = createDrawerNavigator();

export default function DrawerNavigator() {
  return (
    <Drawer.Navigator
      screenOptions={{ headerShown: false, drawerType: 'slide' }}>
      <Drawer.Screen name="Main" component={AppTabs} />
      <Drawer.Screen name={SCREENS.Help} component={HelpScreen} />
      <Drawer.Screen name={SCREENS.Contacts} component={ContactsScreen} />
    </Drawer.Navigator>
  );
}