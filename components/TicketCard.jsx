import { Pressable, StyleSheet, Text, View } from 'react-native';
import StatusBadge from './StatusBadge';

export default function TicketCard({ ticket, onPress }) {
  return (
    <Pressable style={styles.card} onPress={onPress}>
      <View style={styles.topRow}>
        <Text style={styles.title}>{ticket.title}</Text>
        <StatusBadge status={ticket.status} />
      </View>
      <Text style={styles.location}>Konum: {ticket.location}</Text>
      <Text style={styles.link}>Detayı gör →</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 8,
    marginBottom: 8,
  },
  title: {
    flex: 1,
    fontSize: 16,
    fontWeight: '600',
    color: '#111827',
  },
  location: {
    fontSize: 14,
    color: '#4B5563',
    marginBottom: 10,
  },
  link: {
    fontSize: 13,
    fontWeight: '600',
    color: '#6D28D9',
  },
});