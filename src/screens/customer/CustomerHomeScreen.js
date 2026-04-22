import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, ScrollView, RefreshControl } from 'react-native';
import { getAllBusinesses, logUserInteraction } from '../../services/localDatabase';
import { useAuth } from '../../contexts/AuthContext';
import BusinessCard from '../../components/BusinessCard';
import LoadingSpinner from '../../components/LoadingSpinner';
import { getPersonalizedRecommendations } from '../../utils/recommendation';

export default function CustomerHomeScreen({ navigation }) {
  const [featuredBusinesses, setFeaturedBusinesses] = useState([]);
  const [recommendedBusinesses, setRecommendedBusinesses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const { profile } = useAuth();

  useEffect(() => { loadData(); }, []);

  const loadData = async () => {
    try {
      const allBusinesses = await getAllBusinesses();
      const featured = allBusinesses.filter(b => b.is_active).sort((a,b) => b.rating_avg - a.rating_avg).slice(0,5);
      setFeaturedBusinesses(featured);
      const recommendations = await getPersonalizedRecommendations(profile?.id);
      setRecommendedBusinesses(recommendations);
    } catch (error) { console.error(error);
    } finally { setLoading(false); }
  };

  const onRefresh = async () => { setRefreshing(true); await loadData(); setRefreshing(false); };
  const handleBusinessPress = async (business) => {
    if (profile?.id) await logUserInteraction(profile.id, business.id, business.category, 'view');
    navigation.navigate('BusinessDetail', { business });
  };

  if (loading) return <LoadingSpinner />;

  return (
    <ScrollView style={styles.container} refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}>
      <View style={styles.heroSection}>
        <Text style={styles.welcomeText}>Welcome back,</Text>
        <Text style={styles.userName}>{profile?.full_name || 'Customer'}!</Text>
        <Text style={styles.heroSubtext}>Discover amazing local businesses near you</Text>
      </View>
      {recommendedBusinesses.length > 0 && (
        <View style={styles.section}>
          <View style={styles.sectionHeader}><Text style={styles.sectionTitle}>🤖 AI Recommendations For You</Text></View>
          <FlatList data={recommendedBusinesses} keyExtractor={(item) => item.id} renderItem={({item}) => <BusinessCard business={item} onPress={() => handleBusinessPress(item)} />} horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.horizontalList} />
        </View>
      )}
      <View style={styles.section}>
        <View style={styles.sectionHeader}><Text style={styles.sectionTitle}>⭐ Featured Businesses</Text></View>
        <FlatList data={featuredBusinesses} keyExtractor={(item) => item.id} renderItem={({item}) => <BusinessCard business={item} onPress={() => handleBusinessPress(item)} />} horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.horizontalList} />
      </View>
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Browse Categories</Text>
        <View style={styles.categoriesGrid}>
          {['Restaurants','Retail','Services','Health','Education','Tech'].map(cat => (
            <TouchableOpacity key={cat} style={styles.categoryCard} onPress={() => navigation.navigate('Search', { category: cat })}>
              <Text style={styles.categoryText}>{cat}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5f5f5' },
  heroSection: { backgroundColor: '#6200ee', padding: 20, paddingTop: 40, borderBottomLeftRadius: 30, borderBottomRightRadius: 30 },
  welcomeText: { color: '#fff', fontSize: 16, opacity: 0.9 },
  userName: { color: '#fff', fontSize: 24, fontWeight: 'bold', marginTop: 5 },
  heroSubtext: { color: '#fff', fontSize: 14, marginTop: 10, opacity: 0.9 },
  section: { marginTop: 20, paddingHorizontal: 15 },
  sectionHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 15 },
  sectionTitle: { fontSize: 20, fontWeight: 'bold', color: '#333' },
  horizontalList: { paddingRight: 15 },
  categoriesGrid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' },
  categoryCard: { width: '30%', backgroundColor: '#fff', padding: 15, borderRadius: 10, alignItems: 'center', marginBottom: 15, elevation: 2 },
  categoryText: { fontSize: 14, color: '#6200ee', fontWeight: '500' },
});