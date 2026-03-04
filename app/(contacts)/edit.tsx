import React, { useEffect, useState } from 'react';
import { StyleSheet, TextInput, View, TouchableOpacity, Alert, Platform } from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { fetchContactById, updateContact, deleteContact } from '@/api/contacts';

export default function EditContactScreen() {
  const { id } = useLocalSearchParams();
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');

  useEffect(() => {
    const loadContact = async () => {
      const contact = await fetchContactById(id as string);
      if (contact) {
        setName(contact.name);
        setPhone(contact.phone);
      }
    };
    loadContact();
  }, [id]);

  const handleSave = async () => {
    if (!name || !phone) return;
    await updateContact(id as string, { name, phone });
    // Go back to the detail screen and let it reload
    router.back();
  };

  const performDelete = async () => {
    await deleteContact(id as string);
    // Go back to the detail screen, then immediately back to the list
    router.replace('/(contacts)');
  };

  const handleDelete = () => {
    if (Platform.OS === 'web') {
      if (window.confirm(`Delete ${name}?`)) {
        performDelete();
      }
    } else {
      Alert.alert(
        'Delete Contact',
        `Are you sure you want to delete ${name}?`,
        [
          { text: 'Cancel', style: 'cancel' },
          { text: 'Delete', style: 'destructive', onPress: performDelete },
        ]
      );
    }
  };

  return (
    <ThemedView style={styles.container}>
      <View style={styles.formContainer}>

        <ThemedText style={styles.label}>Name</ThemedText>
        <TextInput
          style={styles.input}
          value={name}
          onChangeText={setName}
        />

        <ThemedText style={styles.label}>Phone Number</ThemedText>
        <TextInput
          style={styles.input}
          value={phone}
          onChangeText={setPhone}
          keyboardType="phone-pad"
        />

        <View style={styles.buttonRow}>
          <TouchableOpacity
            style={[styles.button, styles.cancelButton]}
            onPress={() => router.back()}
          >
            <ThemedText style={styles.buttonText}>Cancel</ThemedText>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.button, styles.saveButton]}
            onPress={handleSave}
          >
            <ThemedText style={styles.buttonText}>Save</ThemedText>
          </TouchableOpacity>
        </View>

        <TouchableOpacity
          style={[styles.button, styles.deleteButton]}
          onPress={handleDelete}
        >
          <ThemedText style={styles.buttonText}>Delete Contact</ThemedText>
        </TouchableOpacity>

      </View>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    backgroundColor: '#fff',
  },
  formContainer: {
    flex: 1,
    marginTop: 20,
  },
  label: {
    fontSize: 32, // Large font
    lineHeight: 38,
    fontWeight: 'bold',
    marginBottom: 12,
    color: '#000',
  },
  input: {
    backgroundColor: '#f0f0f0',
    padding: 24,
    borderRadius: 16,
    marginBottom: 32,
    fontSize: 32, // Large font
    lineHeight: 38,
    color: '#000',
    borderWidth: 2,
    borderColor: '#ddd',
  },
  buttonRow: {
    flexDirection: 'row',
    gap: 16,
    marginTop: 20,
    marginBottom: 60,
  },
  button: {
    flex: 1,
    padding: 24,
    borderRadius: 16,
    alignItems: 'center',
  },
  saveButton: {
    backgroundColor: '#0a7ea4',
  },
  cancelButton: {
    backgroundColor: '#6c757d',
  },
  deleteButton: {
    backgroundColor: '#dc3545',
    flex: 0,
  },
  buttonText: {
    color: '#fff',
    fontSize: 28,
    lineHeight: 34,
    fontWeight: 'bold',
  },
});
