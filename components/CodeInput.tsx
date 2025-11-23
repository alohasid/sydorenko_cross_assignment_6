import { View, Text, StyleSheet } from 'react-native';

export default function CodeInput({ code }) {
  return (
    <View style={styles.container}>
      {[0, 1, 2, 3].map((index) => (
        <View key={index} style={styles.digitBox}>
          <Text style={styles.digit}>{code[index] || ''}</Text>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flexDirection: 'row', justifyContent: 'center', gap: 12 },
  digitBox: {
    width: 64,
    height: 64,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#00C2FF',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F5F5F5',
  },
  digit: { fontSize: 32, fontWeight: 'bold', color: '#000' },
});