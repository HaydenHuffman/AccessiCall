import { Stack } from 'expo-router';

export default function ContactsLayout() {
  return (
    <Stack screenOptions={{
      headerStyle: { backgroundColor: '#f4f4f4' },
      headerTintColor: '#000',
      headerTitleStyle: { fontSize: 36, fontWeight: 'bold' }
    }}>
      <Stack.Screen name="index" options={{ title: 'Contacts' }} />
      <Stack.Screen name="new" options={{ title: 'Add Contact', presentation: 'modal' }} />
      <Stack.Screen name="[id]" options={{ title: 'Contact Info' }} />
      <Stack.Screen name="edit" options={{ title: 'Edit Contact', presentation: 'modal' }} />
    </Stack>
  );
}
