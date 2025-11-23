import { TouchableOpacity, View, Text, StyleSheet } from 'react-native';
import { useColors } from '../constants/colors';
import { useState } from 'react';

type Props = {
  label: string;
  onChange: (checked: boolean) => void;
};

export default function Checkbox({ label, onChange }: Props) {
  const [checked, setChecked] = useState(false);
 const colors = useColors();

  const toggle = () => {
    const newValue = !checked;
    setChecked(newValue);
    onChange(newValue);
  };

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: 20,
    marginTop: 20,
  },
  box: {
    width: 24,
    height: 24,
    borderRadius: 6,
    borderWidth: 2,
    borderColor: colors.primary,
    backgroundColor: colors.background,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  checked: {
    backgroundColor: colors.primary,
  },
  checkmark: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
  label: {
    fontSize: 15,
    color: colors.textSecondary,
  },
});

  return (
    <TouchableOpacity style={styles.container} onPress={toggle}>
      <View style={[styles.box, checked && styles.checked]}>
        {checked && <Text style={styles.checkmark}>Check</Text>}
      </View>
      <Text style={styles.label}>{label}</Text>
    </TouchableOpacity>
  );
}
