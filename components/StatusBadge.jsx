import { StyleSheet, Text, View } from 'react-native';

const STATUS_COLORS = {
  Bekliyor: { bg: '#FFF7ED', text: '#C2410C' },
  İşlemde: { bg: '#EFF6FF', text: '#1D4ED8' },
  Çözüldü: { bg: '#F0FDF4', text: '#15803D' },
};

export default function StatusBadge({ status }) {
  const colors = STATUS_COLORS[status] || { bg: '#F3F4F6', text: '#374151' };

  return (
    <View style={[styles.badge, { backgroundColor: colors.bg }]}>
      <Text style={[styles.text, { color: colors.text }]}>{status}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    alignSelf: 'flex-start',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
  },
  text: {
    fontSize: 12,
    fontWeight: '600',
  },
});