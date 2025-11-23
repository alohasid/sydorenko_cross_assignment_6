import { View, Text, StyleSheet, ScrollView } from 'react-native';
import Header from '../components/Header';
import CustomTextInput from '../components/CustomTextInput';
import PrimaryButton from '../components/PrimaryButton';
import Checkbox from '../components/Checkbox';
import { useColors } from '../constants/colors';
import { useState } from 'react';
import { useNavigation } from '@react-navigation/native';

export default function LoginScreen() {
  const [phone, setPhone] = useState('');
  const [agreed, setAgreed] = useState(false);
  const navigation = useNavigation<any>();
  const colors = useColors();

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  scroll: { flexGrow: 1 },
  content: {
    flex: 1,
    justifyContent: 'center',
    paddingBottom: 60,
  },
  welcome: {
    fontSize: 32,
    fontWeight: 'bold',
    color: colors.primary,
    marginLeft: 20,
    marginBottom: 60,
  },
});
  return (
    <View style={styles.container}>
      <Header />
      <ScrollView contentContainerStyle={styles.scroll}>
        <View style={styles.content}>
          <Text style={styles.welcome}>Welcome!</Text>
          <CustomTextInput
            placeholder="Your phone number"
            value={phone}
            onChangeText={setPhone}
          />
          <Checkbox
            label="I've read and agree with the Terms and Conditions and the Privacy Policy."
            onChange={setAgreed}
          />
          <PrimaryButton
            title="Login"
            onPress={() => navigation.navigate('CodeVerification')}
            style={{ marginTop: 40 }}
          />
        </View>
      </ScrollView>
    </View>
  );
}
