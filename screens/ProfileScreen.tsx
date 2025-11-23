import { View, Text, StyleSheet } from 'react-native';
import Header from '../components/Header';
import PrimaryButton from '../components/PrimaryButton';
import { useRoute, useNavigation } from '@react-navigation/native';
import { useColors } from '../constants/colors';

type RouteParams = { productId?: string };

export default function ProfileScreen() {
  const route = useRoute<any>();
  const navigation = useNavigation<any>();
  const { productId } = route.params as RouteParams;
  const colors = useColors();

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  content: { padding: 20, flex: 1, justifyContent: 'center' },
  title: { fontSize: 24, fontWeight: 'bold', marginBottom: 20 },
  info: { fontSize: 16, color: colors.textSecondary, marginBottom: 40 },
});
  return (
    <View style={styles.container}>
      <Header />
      <View style={styles.content}>
        <Text style={styles.title}>Профіль / Деталі</Text>
        <Text style={styles.info}>Це ваш Профіль. Тут буде ваша iнформацiя</Text>

        <PrimaryButton
          title="Повернутись"
          onPress={() => navigation.goBack()}
        />
      </View>
    </View>
  );
}
