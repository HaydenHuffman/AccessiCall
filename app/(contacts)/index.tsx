import { useCallback, useState } from 'react';
import { StyleSheet, FlatList, View, TouchableOpacity } from 'react-native';
import { router, useFocusEffect } from 'expo-router';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Contact, fetchContacts, seedContacts } from '@/api/contacts';

export default function ContactsScreen() {
  const [contacts, setContacts] = useState<Contact[]>([]);

  useFocusEffect(
    useCallback(() => {
      loadContacts();
    }, [])
  );

  const loadContacts = async () => {
    let data = await fetchContacts();
    if (data.length === 0) {
      await seedContacts();
      data = await fetchContacts();
    }
    setContacts(data);
  };

  const renderContact = ({ item }: { item: Contact }) => (
    <TouchableOpacity onPress={() => router.push(`/(contacts)/${item.id}`)}>
      <ThemedView style={styles.contactCard}>
        <ThemedText style={styles.contactName}>{item.name}</ThemedText>
        <ThemedText style={styles.contactPhone}>{item.phone}</ThemedText>
      </ThemedView>
    </TouchableOpacity>
  );

  return (
    <ThemedView style={styles.container}>
      <TouchableOpacity
        style={styles.addButton}
        onPress={() => router.push('/(contacts)/new')}
      >
        <ThemedText style={styles.addButtonText}>+ Add New Contact</ThemedText>
      </TouchableOpacity>

      <FlatList
        data={contacts}
        keyExtractor={(item) => item.id}
        renderItem={renderContact}
        contentContainerStyle={styles.listContainer}
        ListEmptyComponent={
          <View style={styles.centerContainer}>
            <ThemedText style={styles.emptyText}>No contacts found.</ThemedText>
          </View>
        }
      />
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  addButton: {
    backgroundColor: '#0a7ea4',
    margin: 16,
    padding: 24,
    borderRadius: 16,
    alignItems: 'center',
  },
  addButtonText: {
    color: '#fff',
    fontSize: 24,
    lineHeight: 29,
    fontWeight: 'bold',
  },
  listContainer: {
    padding: 16,
    paddingTop: 0,
  },
  contactCard: {
    padding: 24,
    marginBottom: 16,
    borderRadius: 16,
    backgroundColor: '#f9f9f9',
    borderWidth: 2,
    borderColor: '#eee',
  },
  contactName: {
    fontSize: 40, // Extra large font
    lineHeight: 48,
    fontWeight: 'bold',
    marginBottom: 8,
    color: '#000',
  },
  contactPhone: {
    fontSize: 32, // Large font
    lineHeight: 38,
    color: '#444',
  },
  centerContainer: {
    padding: 40,
    alignItems: 'center',
  },
  emptyText: {
    fontSize: 24,
    lineHeight: 29,
    color: '#666',
  },
});
