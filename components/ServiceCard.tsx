import { View, Text, StyleSheet, Image, TouchableOpacity } from 'react-native';
import { useDispatch } from 'react-redux';
import { addToCart } from '../store/cartSlice';
import { Service } from '../types';
import { useColors } from '../constants/colors';

type Props = {
  service: Service;
  onPress: () => void;
};

export default function ServiceCard({ service, onPress }: Props) {
  const dispatch = useDispatch();
  const colors = useColors();
    const styles = StyleSheet.create({
      card: { borderRadius: 16, overflow: 'hidden', marginBottom: 12, elevation: 4 },
      image: { width: '100%', height: 140 },
      info: { padding: 12 },
      title: { fontSize: 18, fontWeight: '600' },
      price: { fontSize: 16, marginTop: 4 },
      addBtn: { marginTop: 8, backgroundColor: '#00C2FF', padding: 8, borderRadius: 8, alignItems: 'center' },
      addText: { color: '#fff', fontWeight: '600' },
    });

  return (
    <TouchableOpacity style={[styles.card, { backgroundColor: colors.card }]} onPress={onPress}>
      <Image source={{ uri: service?.image }} style={styles.image} />
      <View style={styles.info}>
        <Text style={[styles.title, { color: colors.text }]} numberOfLines={1}>
          {service?.name}
        </Text>
        <Text style={[styles.price, { color: colors.primary }]}>${service?.price}</Text>
        <TouchableOpacity
          style={styles.addBtn}
          onPress={(e) => {
            e.stopPropagation();
            dispatch(addToCart(service));
            alert('Додано в кошик!');
          }}
        >
          <Text style={styles.addText}>Додати</Text>
        </TouchableOpacity>
      </View>
    </TouchableOpacity>
  );
}
