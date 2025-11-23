import { View, Text, StyleSheet, Image, ScrollView, ActivityIndicator } from 'react-native';
import Header from '../components/Header';
import PrimaryButton from '../components/PrimaryButton';
import { useRoute, useNavigation } from '@react-navigation/native';
import { fetchServices } from '../api/services';
import { Service } from '../types';
import { useState, useEffect } from 'react';
import { useColors } from '../constants/colors';

export default function ServiceDetailsScreen() {
  const route = useRoute<any>();
  const navigation = useNavigation<any>();
  const { serviceId } = route.params;
  const colors = useColors();

  const [service, setService] = useState<Service | null>(null);
  const [loading, setLoading] = useState(true);

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  scroll: { paddingBottom: 40 },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  image: { width: '100%', height: 240, borderRadius: 16, margin: 16 },
  content: { paddingHorizontal: 20 },
  title: { fontSize: 24, fontWeight: 'bold', marginBottom: 8 },
  price: { fontSize: 20, color: colors.primary, marginBottom: 16 },
  desc: { fontSize: 16, color: '#444', lineHeight: 24, marginBottom: 32 },
  backBtn: { marginTop: 12, backgroundColor: '#E0E0E0' },
  error: { color: 'red', fontSize: 18, marginBottom: 20 },
});
  useEffect(() => {
    const loadService = async () => {
      try {
        const services = await fetchServices();
        const found = services.find(s => s.id === serviceId);
        setService(found || null);
      } catch {
        alert('Не вдалося завантажити деталі');
      } finally {
        setLoading(false);
      }
    };
    loadService();
  }, [serviceId]);

  if (loading) {
    return (
      <View style={styles.center}>
        <Header />
        <ActivityIndicator size="large" color={COLORS.primary} />
      </View>
    );
  }

  if (!service) {
    return (
      <View style={styles.center}>
        <Header />
        <Text style={styles.error}>Послуга не знайдена</Text>
        <PrimaryButton title="Назад" onPress={() => navigation.goBack()} />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Header />
      <ScrollView contentContainerStyle={styles.scroll}>
        <Image source={{ uri: service.image }} style={styles.image} />
        <View style={styles.content}>
          <Text style={styles.title}>{service.name}</Text>
          <Text style={styles.price}>${service.price}</Text>
          <Text style={styles.desc}>{service.description}</Text>
          <PrimaryButton title="Замовити" onPress={() => alert('Замовлено!')} />
          <PrimaryButton
            title="Назад"
            onPress={() => navigation.goBack()}
            style={styles.backBtn}
          />
        </View>
      </ScrollView>
    </View>
  );
}
