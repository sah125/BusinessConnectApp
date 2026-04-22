import React, { useState, useEffect } from 'react';
import { View, Text, FlatList, TouchableOpacity, TextInput, Modal, Alert, StyleSheet } from 'react-native';
import { getBusinessesByOwner, getProductsByBusiness, addProduct, deleteProduct } from '../../services/localDatabase';
import { useAuth } from '../../contexts/AuthContext';
import Icon from 'react-native-vector-icons/MaterialIcons';

export default function ManageProductsScreen() {
  const { profile } = useAuth();
  const [products, setProducts] = useState([]);
  const [modalVisible, setModalVisible] = useState(false);
  const [productName, setProductName] = useState('');
  const [productDesc, setProductDesc] = useState('');
  const [productPrice, setProductPrice] = useState('');
  const [businessId, setBusinessId] = useState(null);

  useEffect(() => {
    load();
  }, []);

  const load = async () => {
    const businesses = await getBusinessesByOwner(profile.id);
    if (businesses.length > 0) {
      setBusinessId(businesses[0].id);
      const prods = await getProductsByBusiness(businesses[0].id);
      setProducts(prods);
    }
  };

  const handleAdd = async () => {
    if (!productName || !productPrice) { Alert.alert('Error', 'Please fill name and price'); return; }
    await addProduct(businessId, { name: productName, description: productDesc, price: parseFloat(productPrice), category: 'General', is_available: true });
    setProductName(''); setProductDesc(''); setProductPrice('');
    setModalVisible(false);
    load();
  };

  const handleDelete = (id) => {
    Alert.alert('Delete', 'Remove this product?', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Delete', onPress: async () => { await deleteProduct(businessId, id); load(); } },
    ]);
  };

  const renderItem = ({ item }) => (
    <View style={styles.productCard}>
      <View style={styles.productInfo}>
        <Text style={styles.productName}>{item.name}</Text>
        <Text style={styles.productDesc}>{item.description}</Text>
        <Text style={styles.productPrice}>${item.price}</Text>
      </View>
      <TouchableOpacity onPress={() => handleDelete(item.id)}><Icon name="delete" size={24} color="#f44336" /></TouchableOpacity>
    </View>
  );

  return (
    <View style={styles.container}>
      <FlatList data={products} keyExtractor={(item) => item.id} renderItem={renderItem} ListEmptyComponent={<Text style={styles.empty}>No products yet. Add one!</Text>} />
      <TouchableOpacity style={styles.fab} onPress={() => setModalVisible(true)}><Icon name="add" size={30} color="#fff" /></TouchableOpacity>
      <Modal visible={modalVisible} animationType="slide" transparent>
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Add Product</Text>
            <TextInput placeholder="Product Name" style={styles.input} value={productName} onChangeText={setProductName} />
            <TextInput placeholder="Description" style={styles.input} value={productDesc} onChangeText={setProductDesc} multiline />
            <TextInput placeholder="Price" style={styles.input} value={productPrice} onChangeText={setProductPrice} keyboardType="numeric" />
            <View style={styles.modalButtons}>
              <TouchableOpacity style={styles.cancelModal} onPress={() => setModalVisible(false)}><Text>Cancel</Text></TouchableOpacity>
              <TouchableOpacity style={styles.addModal} onPress={handleAdd}><Text style={{ color: '#fff' }}>Add</Text></TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5f5f5' },
  productCard: { backgroundColor: '#fff', margin: 10, padding: 15, borderRadius: 10, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  productInfo: { flex: 1 },
  productName: { fontSize: 18, fontWeight: 'bold' },
  productDesc: { fontSize: 14, color: '#666', marginTop: 4 },
  productPrice: { fontSize: 16, color: '#6200ee', fontWeight: 'bold', marginTop: 6 },
  fab: { position: 'absolute', bottom: 20, right: 20, backgroundColor: '#6200ee', width: 56, height: 56, borderRadius: 28, justifyContent: 'center', alignItems: 'center', elevation: 4 },
  modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.5)', justifyContent: 'center', alignItems: 'center' },
  modalContent: { backgroundColor: '#fff', width: '90%', padding: 20, borderRadius: 12 },
  modalTitle: { fontSize: 20, fontWeight: 'bold', marginBottom: 15 },
  input: { borderWidth: 1, borderColor: '#ddd', borderRadius: 8, padding: 12, marginBottom: 15 },
  modalButtons: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 10 },
  cancelModal: { flex: 1, alignItems: 'center', padding: 12, marginRight: 10, borderWidth: 1, borderColor: '#ddd', borderRadius: 8 },
  addModal: { flex: 1, backgroundColor: '#6200ee', alignItems: 'center', padding: 12, borderRadius: 8 },
  empty: { textAlign: 'center', marginTop: 50, color: '#666' },
});