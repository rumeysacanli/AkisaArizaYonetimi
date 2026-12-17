import { router, useLocalSearchParams } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import StatusBadge from '../../components/StatusBadge';
import { initialTickets } from '../../data/tickets';

export default function TicketDetailScreen() {
  const { id } = useLocalSearchParams();
  const ticket = initialTickets.find((item) => item.id === id);

  if (!ticket) {
    return (
      <View style={styles.container}>
        <View style={styles.card}>
          <Text style={styles.errorTitle}>Arıza bulunamadı</Text>
          <Text style={styles.errorText}>
            {id} numaralı bir arıza kaydı sistemde mevcut değil.
          </Text>
          <Pressable style={styles.button} onPress={() => router.back()}>
            <Text style={styles.buttonText}>Listeye Dön</Text>
          </Pressable>
        </View>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.idText}>Kayıt No: #{ticket.id}</Text>
        <Text style={styles.title}>{ticket.title}</Text>

        <View style={styles.row}>
          <Text style={styles.label}>Konum:</Text>
          <Text style={styles.value}>{ticket.location}</Text>
        </View>

        <View style={styles.row}>
          <Text style={styles.label}>Durum:</Text>
          <StatusBadge status={ticket.status} />
        </View>

        <Text style={styles.label}>Açıklama:</Text>
        <Text style={styles.description}>{ticket.description}</Text>

        <Pressable style={styles.button} onPress={() => router.back()}>
          <Text style={styles.buttonText}>Geri Dön</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F9FAFB',
    padding: 16,
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    padding: 20,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  idText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#6D28D9',
    marginBottom: 6,
  },
  title: {
    fontSize: 22,
    fontWeight: '700',
    color: '#111827',
    marginBottom: 16,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 12,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: '#374151',
    marginTop: 4,
  },
  value: {
    fontSize: 14,
    color: '#111827',
  },
  description: {
    fontSize: 15,
    color: '#4B5563',
    lineHeight: 22,
    marginTop: 4,
    marginBottom: 20,
  },
  errorTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#B91C1C',
    marginBottom: 8,
  },
  errorText: {
    fontSize: 15,
    color: '#4B5563',
    marginBottom: 20,
  },
  button: {
    backgroundColor: '#6D28D9',
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: 'center',
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '600',
  },
});