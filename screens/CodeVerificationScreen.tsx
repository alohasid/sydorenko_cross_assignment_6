import { View, Text, StyleSheet, ScrollView, TextInput, TouchableOpacity } from 'react-native';
import Header from '../components/Header';
import PrimaryButton from '../components/PrimaryButton';
import { useColors } from '../constants/colors';
import { useState } from 'react';
import { useNavigation } from '@react-navigation/native';

export default function CodeVerificationScreen() {
  const [code, setCode] = useState('');
  const navigation = useNavigation<any>();
  const colors = useColors();

  // Автоматично фокус на наступне поле
  const inputs = Array(4).fill(0);
  let fields: TextInput[] = [];

  const handleInput = (text: string, index: number) => {
    const newCode = code.split('');
    newCode[index] = text;
    setCode(newCode.join('').slice(0, 4));

    // Перейти до наступного поля
    if (text && index < 3) {
      fields[index + 1].focus();
    }
  };

  const handleResend = () => {
    alert('Новий код надіслано!');
  };

  const handleContinue = () => {
    if (code.length === 4) {
      navigation.replace('AppTabs'); // Перехід до головної
    } else {
      alert('Введіть повний 4-значний код');
    }
  };

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  scroll: { flexGrow: 1 },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 12,
  },
  subtitle: {
    fontSize: 16,
    color: colors.textSecondary,
    textAlign: 'center',
    marginBottom: 60,
  },
  codeContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 12,
    marginBottom: 24,
  },
  digitInput: {
    width: 64,
    height: 64,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: colors.primary,
    backgroundColor: colors.lightGray,
    textAlign: 'center',
    fontSize: 32,
    fontWeight: 'bold',
    color: '#000',
  },
  resend: {
    marginTop: 24,
    color: colors.primary,
    fontSize: 16,
    textDecorationLine: 'underline',
  },
});
  return (
    <View style={styles.container}>
      <Header />
      <ScrollView contentContainerStyle={styles.scroll}>
        <View style={styles.content}>
          <Text style={styles.title}>Enter confirmation code</Text>
          <Text style={styles.subtitle}>
            A 4-digit code was sent to{'\n'}+380666543210
          </Text>

          {/* Інтерактивні поля */}
          <View style={styles.codeContainer}>
            {inputs.map((_, index) => (
              <TextInput
                key={index}
                ref={ref => ref && (fields[index] = ref)}
                style={styles.digitInput}
                keyboardType="number-pad"
                maxLength={1}
                value={code[index] || ''}
                onChangeText={text => handleInput(text, index)}
                autoFocus={index === 0}
              />
            ))}
          </View>

          <TouchableOpacity onPress={handleResend}>
            <Text style={styles.resend}>Resend code</Text>
          </TouchableOpacity>

          <PrimaryButton
            title="Continue"
            onPress={handleContinue}
            style={{ marginTop: 40, width: '100%' }}
          />
        </View>
      </ScrollView>
    </View>
  );
}
