import React, { useState } from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';

const SAMPLE_PROMOS = [
  { id: '1', title: '20% off Pizza', description: 'Use code PIZZA20', discount: 20, endDate: '2025-12-31' },
];

export default function ManagePromotionsScreen() {
  const [promotions] = useState(SAMPLE_PROMOS);

  const handleAdd = () => Alert.alert('Coming Soon', 'Promotion creation will be available in next update');

  const renderItem = ({ item }) => (
    <View style={styles.card}>
      <View style={styles.info}>
        <Text style={styles.title}>{item.title}</Text>
        <Text style={styles.desc}>{item.description}</Text>
        <Text style={styles.discount}>Save {item.discount}%</Text>
      </View>
      <Icon name="local-offer" size={30} color="#6200ee" />
    </View>
  );

  return (
    <View style={styles.container}>
      <FlatList data={promotions} renderItem={renderItem} keyExtractor={item => item.id} />
      <TouchableOpacity style={styles.fab} onPress={handleAdd}><Icon name="add" size={30} color="#fff" /></TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5f5f5' },
  card: { backgroundColor: '#fff', margin: 10, padding: 15, borderRadius: 10, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  info: { flex: 1 },
  title: { fontSize: 18, fontWeight: 'bold' },
  desc: { fontSize: 14, color: '#666', marginTop: 4 },
  discount: { fontSize: 16, color: '#6200ee', fontWeight: 'bold', marginTop: 6 },
  fab: { position: 'absolute', bottom: 20, right: 20, backgroundColor: '#6200ee', width: 56, height: 56, borderRadius: 28, justifyContent: 'center', alignItems: 'center', elevation: 4 },
});