import { View, Text, StyleSheet } from 'react-native';
import Header from '../components/Header';
import { COLORS } from '../constants/colors';

export default function HelpScreen() {
  return (
    <View style={styles.container}>
      <Header />
      <Text style={styles.text}>Допомога – FAQ, інструкції...</Text>
    </View>
  );
}
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background, padding: 20 },
  text: { fontSize: 18 },
});