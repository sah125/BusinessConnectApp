import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert, ScrollView } from 'react-native';
import { useAuth } from '../../contexts/AuthContext';

export default function ProfileScreen() {
  const { profile, updateProfile, signOut } = useAuth();
  const [fullName, setFullName] = useState(profile?.full_name || '');
  const [editing, setEditing] = useState(false);

  const handleUpdate = async () => {
    try {
      await updateProfile({ full_name: fullName });
      setEditing(false);
      Alert.alert('Success', 'Profile updated');
    } catch (error) {
      Alert.alert('Error', error.message);
    }
  };

const handleLogout = () => {
  Alert.alert('Logout', 'Are you sure?', [
    { text: 'Cancel', style: 'cancel' },
    { text: 'Logout', onPress: () => signOut() },
  ]);
};

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}><Text style={styles.title}>My Profile</Text></View>
      <View style={styles.card}>
        <Text style={styles.label}>Email</Text><Text style={styles.value}>{profile?.email}</Text>
        <Text style={styles.label}>Full Name</Text>
        {editing ? <TextInput style={styles.input} value={fullName} onChangeText={setFullName} /> : <Text style={styles.value}>{profile?.full_name}</Text>}
        <Text style={styles.label}>Role</Text><Text style={styles.value}>{profile?.role === 'business_owner' ? 'Business Owner' : 'Customer'}</Text>
        {editing ? (
          <View style={styles.buttonRow}>
            <TouchableOpacity style={styles.saveButton} onPress={handleUpdate}><Text style={styles.buttonText}>Save</Text></TouchableOpacity>
            <TouchableOpacity style={styles.cancelButton} onPress={() => setEditing(false)}><Text style={styles.cancelText}>Cancel</Text></TouchableOpacity>
          </View>
        ) : (
          <TouchableOpacity style={styles.editButton} onPress={() => setEditing(true)}><Text style={styles.buttonText}>Edit Profile</Text></TouchableOpacity>
        )}
        <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}><Text style={styles.logoutText}>Logout</Text></TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5f5f5' },
  header: { backgroundColor: '#6200ee', padding: 30, paddingTop: 50, alignItems: 'center' },
  title: { fontSize: 24, fontWeight: 'bold', color: '#fff' },
  card: { backgroundColor: '#fff', margin: 20, padding: 20, borderRadius: 12, elevation: 2 },
  label: { fontSize: 14, fontWeight: '600', color: '#666', marginTop: 15, marginBottom: 5 },
  value: { fontSize: 16, color: '#333', paddingBottom: 5 },
  input: { borderWidth: 1, borderColor: '#ddd', borderRadius: 8, padding: 10, fontSize: 16 },
  buttonRow: { flexDirection: 'row', marginTop: 20, gap: 10 },
  saveButton: { flex: 1, backgroundColor: '#6200ee', padding: 12, borderRadius: 8, alignItems: 'center' },
  cancelButton: { flex: 1, borderWidth: 1, borderColor: '#6200ee', padding: 12, borderRadius: 8, alignItems: 'center' },
  editButton: { backgroundColor: '#6200ee', padding: 12, borderRadius: 8, alignItems: 'center', marginTop: 20 },
  logoutButton: { marginTop: 30, padding: 12, alignItems: 'center' },
  buttonText: { color: '#fff', fontWeight: '600' },
  cancelText: { color: '#6200ee', fontWeight: '600' },
  logoutText: { color: '#f44336', fontSize: 16 },
});