import { router } from 'expo-router';
import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import TicketCard from '../components/TicketCard';
import { initialTickets } from '../data/tickets';

export default function TicketListScreen() {
  return (
    <View style={styles.container}>
      <FlatList
        data={initialTickets}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        renderItem={({ item }) => (
          <TicketCard
            ticket={item}
            onPress={() => router.push(`/ariza/${item.id}`)}
          />
        )}
        ListFooterComponent={
          <Pressable
            style={styles.testButton}
            onPress={() => router.push('/ariza/999')}
          >
            <Text style={styles.testButtonText}>
              Hatalı ID Testi (/ariza/999)
            </Text>
          </Pressable>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F9FAFB',
  },
  listContent: {
    padding: 16,
  },
  testButton: {
    marginTop: 8,
    padding: 12,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#D1D5DB',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
  },
  testButtonText: {
    fontSize: 13,
    color: '#6B7280',
    fontWeight: '500',
  },
});