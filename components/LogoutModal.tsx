import { Modal, View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import PrimaryButton from './PrimaryButton';
import { useColors } from '../constants/colors';

type Props = {
  visible: boolean;
  onCancel: () => void;
  onLogout: () => void;
};

export default function LogoutModal({ visible, onCancel, onLogout }: Props) {
      const colors = useColors();

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modal: {
    backgroundColor: colors.background,
    borderRadius: 20,
    padding: 24,
    width: '85%',
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 12,
  },
  message: {
    fontSize: 16,
    color: colors.textSecondary,
    textAlign: 'center',
    marginBottom: 32,
  },
  buttons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 12,
  },
  cancelBtn: {
    backgroundColor: '#E0E0E0',
  },
});
  return (
    <Modal transparent visible={visible} animationType="fade">
      <View style={styles.overlay}>
        <View style={styles.modal}>
          <Text style={styles.title}>Log out</Text>
          <Text style={styles.message}>
            Are you sure you want to log out? You'll need to login again to use the app.
          </Text>
          <View style={styles.buttons}>
            <PrimaryButton title="Cancel" onPress={onCancel} style={styles.cancelBtn} />
            <PrimaryButton title="Log out" onPress={onLogout} />
          </View>
        </View>
      </View>
    </Modal>
  );
}
