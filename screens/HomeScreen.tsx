import { View, Text, StyleSheet, FlatList, ActivityIndicator } from 'react-native';
import Header from '../components/Header';
import ServiceCard from '../components/ServiceCard';
import { fetchServices } from '../api/services';
import { Service } from '../types';
import { useState, useEffect } from 'react';
import { useNavigation } from '@react-navigation/native';
import { SCREENS } from '../constants/screens';
import { useColors } from '../constants/colors';
import PrimaryButton from '../components/PrimaryButton';

export default function HomeScreen() {
  const [services, setServices] = useState<Service[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const navigation = useNavigation<any>();
  const colors = useColors();

  useEffect(() => {
    loadServices();
  }, []);

  const loadServices = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await fetchServices();
      setServices(data);
    } catch (err) {
      setError('Не вдалося завантажити послуги. Перевірте інтернет.');
    } finally {
      setLoading(false);
    }
  };

  const handleServicePress = (serviceId: string) => {
    navigation.navigate(SCREENS.ServiceDetails, { serviceId });
  };

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 20 },
  loadingText: { marginTop: 16, fontSize: 16, color: colors.textSecondary },
  errorText: { color: 'red', textAlign: 'center', marginBottom: 20, fontSize: 16 },
  list: { padding: 16 },
});

  if (loading) {
    return (
      <View style={styles.center}>
        <Header />
        <ActivityIndicator size="large" color={colors.primary} />
        <Text style={styles.loadingText}>Завантаження послуг...</Text>
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.center}>
        <Header />
        <Text style={styles.errorText}>{error}</Text>
        <PrimaryButton title="Спробувати ще" onPress={loadServices} />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Header />
      <FlatList
        data={services}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <ServiceCard
            service={item}
            onPress={() => handleServicePress(item.id)}
          />
        )}
        contentContainerStyle={styles.list}
      />
    </View>
  );
}
