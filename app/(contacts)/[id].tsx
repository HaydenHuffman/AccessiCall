import React, { useEffect, useState } from 'react';
import { StyleSheet, View, TouchableOpacity, Linking, Alert } from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Contact, fetchContactById } from '@/api/contacts';

export default function ContactDetailScreen() {
  const { id } = useLocalSearchParams();
  const [contact, setContact] = useState<Contact | null>(null);

  useEffect(() => {
    const loadContact = async () => {
      const data = await fetchContactById(id as string);
      setContact(data);
    };
    loadContact();
  }, [id]);

  const handleCall = () => {
    if (!contact?.phone) return;

    const phoneNumber = `tel:${contact.phone}`;
    Linking.canOpenURL(phoneNumber)
      .then(supported => {
        if (!supported) {
          Alert.alert('Error', 'Phone calling is not available on this device');
        } else {
          return Linking.openURL(phoneNumber);
        }
      })
      .catch(err => console.error('An error occurred', err));
  };

  if (!contact) {
    return (
      <ThemedView style={styles.centerContainer}>
        <ThemedText style={styles.nameText}>Loading...</ThemedText>
      </ThemedView>
    );
  }

  return (
    <ThemedView style={styles.container}>
      <View style={styles.header}>
        <ThemedText style={styles.nameText}>{contact.name}</ThemedText>
        <ThemedText style={styles.phoneText}>{contact.phone}</ThemedText>
      </View>

      <View style={styles.actionContainer}>
        <TouchableOpacity
          style={[styles.button, styles.callButton]}
          onPress={handleCall}
        >
          <ThemedText style={styles.callButtonText}>📞 CALL</ThemedText>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.button, styles.editButton]}
          onPress={() => router.push({ pathname: '/(contacts)/edit', params: { id: contact.id } })}
        >
          <ThemedText style={styles.buttonText}>Edit</ThemedText>
        </TouchableOpacity>
      </View>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#fff',
  },
  centerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  header: {
    alignItems: 'center',
    marginTop: 40,
    marginBottom: 60,
  },
  nameText: {
    fontSize: 60, // Massive font
    lineHeight: 72,
    fontWeight: 'bold',
    textAlign: 'center',
    color: '#000',
    marginBottom: 16,
  },
  phoneText: {
    fontSize: 48, // Very large font
    lineHeight: 58,
    color: '#444',
    textAlign: 'center',
  },
  actionContainer: {
    flex: 1,
    gap: 24,
  },
  button: {
    padding: 32,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  callButton: {
    backgroundColor: '#28a745', // Green for go/call
    padding: 48, // Make call button massive
  },
  callButtonText: {
    color: '#fff',
    fontSize: 48,
    lineHeight: 58,
    fontWeight: '900',
  },
  editButton: {
    backgroundColor: '#6c757d',
    marginTop: 'auto', // Push to bottom
    marginBottom: 40,
  },
  buttonText: {
    color: '#fff',
    fontSize: 32,
    lineHeight: 38,
    fontWeight: 'bold',
  },
});
