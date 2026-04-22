import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert, ScrollView } from 'react-native';
import { useAuth } from '../../contexts/AuthContext';

export default function BusinessProfileScreen() {
  const { profile } = useAuth();
  const [businessName, setBusinessName] = useState('');
  const [businessDesc, setBusinessDesc] = useState('');

  const handleUpdate = () => Alert.alert('Info', 'Business profile update will be available soon');

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}><Text style={styles.title}>Business Settings</Text></View>
      <View style={styles.card}>
        <Text style={styles.label}>Business Name</Text>
        <TextInput style={styles.input} value={businessName} onChangeText={setBusinessName} placeholder="Your business name" />
        <Text style={styles.label}>Description</Text>
        <TextInput style={[styles.input, { height: 100 }]} value={businessDesc} onChangeText={setBusinessDesc} multiline placeholder="Describe your business" />
        <TouchableOpacity style={styles.button} onPress={handleUpdate}><Text style={styles.buttonText}>Save Changes</Text></TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5f5f5' },
  header: { backgroundColor: '#6200ee', padding: 30, paddingTop: 50, alignItems: 'center' },
  title: { fontSize: 24, fontWeight: 'bold', color: '#fff' },
  card: { backgroundColor: '#fff', margin: 20, padding: 20, borderRadius: 12 },
  label: { fontSize: 14, fontWeight: '600', color: '#666', marginTop: 15, marginBottom: 5 },
  input: { borderWidth: 1, borderColor: '#ddd', borderRadius: 8, padding: 12, fontSize: 16 },
  button: { backgroundColor: '#6200ee', padding: 15, borderRadius: 8, alignItems: 'center', marginTop: 20 },
  buttonText: { color: '#fff', fontWeight: '600' },
});