import React, { useState, useEffect } from 'react';
import { View, TextInput, FlatList, StyleSheet } from 'react-native';
import { searchBusinesses, getAllBusinesses } from '../../services/localDatabase';
import BusinessCard from '../../components/BusinessCard';

export default function SearchScreen({ navigation, route }) {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const [allBusinesses, setAllBusinesses] = useState([]);

  useEffect(() => {
    const load = async () => {
      const businesses = await getAllBusinesses();
      setAllBusinesses(businesses);
      setResults(businesses);
      if (route.params?.category) {
        setQuery(route.params.category);
        const filtered = await searchBusinesses(route.params.category);
        setResults(filtered);
      }
    };
    load();
  }, [route.params?.category]);

  const handleSearch = async (text) => {
    setQuery(text);
    if (text.trim() === '') setResults(allBusinesses);
    else {
      const searched = await searchBusinesses(text);
      setResults(searched);
    }
  };

  return (
    <View style={styles.container}>
      <TextInput style={styles.searchInput} placeholder="Search businesses, products..." value={query} onChangeText={handleSearch} />
      <FlatList data={results} keyExtractor={(item) => item.id} renderItem={({item}) => <BusinessCard business={item} onPress={() => navigation.navigate('BusinessDetail', { business: item })} />} contentContainerStyle={styles.list} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5f5f5', padding: 15 },
  searchInput: { backgroundColor: '#fff', padding: 15, borderRadius: 10, marginBottom: 15, fontSize: 16 },
  list: { paddingBottom: 20 },
});