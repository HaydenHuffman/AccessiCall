import AsyncStorage from '@react-native-async-storage/async-storage';

export interface Contact {
  id: string;
  name: string;
  phone: string;
}

const STORAGE_KEY = 'accessicall_contacts';

export const fetchContacts = async (): Promise<Contact[]> => {
  try {
    const jsonValue = await AsyncStorage.getItem(STORAGE_KEY);
    return jsonValue != null ? JSON.parse(jsonValue) : [];
  } catch (e) {
    console.error('Failed to fetch contacts', e);
    return [];
  }
};

export const fetchContactById = async (id: string): Promise<Contact | null> => {
  const contacts = await fetchContacts();
  return contacts.find(c => c.id === id) || null;
};

export const createContact = async (contact: Omit<Contact, 'id'>): Promise<Contact> => {
  const contacts = await fetchContacts();
  const newContact: Contact = {
    ...contact,
    id: Date.now().toString(), // Simple ID generation
  };
  const newContacts = [...contacts, newContact];

  // Sort alphabetically by name
  newContacts.sort((a, b) => a.name.localeCompare(b.name));

  await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(newContacts));
  return newContact;
};

export const updateContact = async (id: string, updatedContact: Omit<Contact, 'id'>): Promise<Contact> => {
  const contacts = await fetchContacts();
  const index = contacts.findIndex(c => c.id === id);

  if (index === -1) {
    throw new Error('Contact not found');
  }

  const finalContact = { ...updatedContact, id };
  contacts[index] = finalContact;

  // Re-sort in case name changed
  contacts.sort((a, b) => a.name.localeCompare(b.name));

  await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(contacts));
  return finalContact;
};

export const deleteContact = async (id: string): Promise<void> => {
  const contacts = await fetchContacts();
  const filteredContacts = contacts.filter(c => c.id !== id);
  await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(filteredContacts));
};

// Seed with some initial data for easy testing
export const seedContacts = async () => {
  const current = await fetchContacts();
  if (current.length === 0) {
    await createContact({ name: 'Emergency Services', phone: '911' });
    await createContact({ name: 'Mom', phone: '555-0199' });
    await createContact({ name: 'Dr. Smith', phone: '555-0200' });
  }
};
