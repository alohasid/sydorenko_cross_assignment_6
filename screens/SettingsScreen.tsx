import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Image,
  TouchableOpacity,
} from 'react-native';
import Header from '../components/Header';
import SettingsRow from '../components/SettingsRow';
import LogoutModal from '../components/LogoutModal';
import { useState } from 'react';
import { useTheme } from '../context/ThemeContext';
import { useColors } from '../constants/colors';

export default function SettingsScreen() {
  const [modalVisible, setModalVisible] = useState(false);
  const { theme, toggleTheme } = useTheme();
  const colors = useColors();

  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: colors.background,
    },
    profile: {
      alignItems: 'center',
      paddingVertical: 40,
      borderBottomWidth: 1,
      borderColor: colors.border,
    },
    avatar: {
      width: 100,
      height: 100,
      borderRadius: 50,
      overflow: 'hidden',
      marginBottom: 16,
      backgroundColor: '#E0E0E0',
    },
    avatarImg: { width: '100%', height: '100%' },
    name: { fontSize: 20, fontWeight: 'bold', color: colors.text },
    email: { fontSize: 16, color: colors.textSecondary, marginTop: 4 },
    themeRow: {
      paddingHorizontal: 20,
      paddingVertical: 16,
      backgroundColor: colors.card,
      borderBottomWidth: 1,
      borderColor: colors.border,
    },
  });

  return (
    <View style={styles.container}>
      <Header />
      <ScrollView>
        <View style={styles.profile}>
          <View style={styles.avatar}>
            <Image
                source={'../assets/images/android-icon-background.png'}
                style={styles.avatarImg}
            />
          </View>
          <Text style={styles.name}>Lucas Scott</Text>
          <Text style={styles.email}>lucas.scott@example.com</Text>
        </View>

        <View>
          <TouchableOpacity onPress={toggleTheme} style={styles.themeRow}>
            <Text style={{ color: colors.text, fontSize: 17 }}>
              Змінити тему → {theme === 'light' ? 'Темна' : 'Світла'}
            </Text>
          </TouchableOpacity>

          <SettingsRow title="Saved Messages" onPress={() => {}} />
          <SettingsRow title="Appearance" onPress={() => {}} />
          <SettingsRow title="Language" onPress={() => {}} />
          <SettingsRow title="Privacy & Security" onPress={() => {}} />
          <SettingsRow title="Storage" onPress={() => {}} />
          <SettingsRow
            title="Log out"
            onPress={() => setModalVisible(true)}
            textStyle={{ color: '#FF3B30' }}
          />
        </View>
      </ScrollView>

      <LogoutModal
        visible={modalVisible}
        onCancel={() => setModalVisible(false)}
        onLogout={() => setModalVisible(false)}
      />
    </View>
  );
}