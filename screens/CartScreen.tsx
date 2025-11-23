import { View, Text, StyleSheet, FlatList, TouchableOpacity } from 'react-native';
import Header from '../components/Header';
import PrimaryButton from '../components/PrimaryButton';
import { useSelector, useDispatch } from 'react-redux';
import { RootState } from '../store';
import { removeFromCart, clearCart } from '../store/cartSlice';
import { useColors } from '../constants/colors';

export default function CartScreen() {
  const colors = useColors();
  const cart = useSelector((state: RootState) => state.cart.items);
  const dispatch = useDispatch();

  const total = cart.reduce((sum, item)  => sum + parseFloat(item.price) * item.quantity, 0);

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <Header />
      {cart.length === 0 ? (
        <Text style={[styles.empty, { color: colors.textSecondary }]}>Кошик порожній</Text>
      ) : (
        <>
          <FlatList
            data={cart}
            keyExtractor={item => item.id}
            renderItem={({ item }) => (
              <View style={[styles.item, { backgroundColor: colors.card }]}>
                <Text style={{ color: colors.text }}>{item.name}</Text>
                <Text style={{ color: colors.primary }}>
                  ${item.price} × {item.quantity}
                </Text>
                <TouchableOpacity onPress={() => dispatch(removeFromCart(item.id))}>
                  <Text style={styles.remove}>Видалити</Text>
                </TouchableOpacity>
              </View>
            )}
          />
          <View style={styles.footer}>
            <Text style={[styles.total, { color: colors.text }]}>Всього: ${total.toFixed(2)}</Text>
            <PrimaryButton title="Оформити" onPress={() => alert('Замовлення оформлено!')} />
            <PrimaryButton title="Очистити" onPress={() => dispatch(clearCart())} style={{ marginTop: 8, backgroundColor: '#FF4444' }} />
          </View>
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  empty: { textAlign: 'center', marginTop: 50, fontSize: 18 },
  item: { padding: 16, margin: 8, borderRadius: 12, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  remove: { color: '#FF4444' },
  footer: { padding: 20 },
  total: { fontSize: 20, fontWeight: 'bold', marginBottom: 16 },
});