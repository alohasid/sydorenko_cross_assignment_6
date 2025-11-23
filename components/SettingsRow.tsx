import { TouchableOpacity, View, Text, StyleSheet, Image } from 'react-native';

export default function SettingsRow({ title, onPress }) {
  return (
    <TouchableOpacity style={styles.row} onPress={onPress}>
      <Text style={styles.title}>{title}</Text>
      <Image source={require('../assets/images/adaptive-icon.png')} style={styles.arrow} />
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 16,
    paddingHorizontal: 20,
  },
  title: { fontSize: 17, color: '#333' },
  arrow: { width: 16, height: 16, tintColor: '#888' },
});