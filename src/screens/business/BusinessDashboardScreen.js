import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { getBusinessesByOwner, getProductsByBusiness } from '../../services/localDatabase';
import { useAuth } from '../../contexts/AuthContext';
import LoadingSpinner from '../../components/LoadingSpinner';

export default function BusinessDashboardScreen({ navigation }) {
  const { profile, signOut } = useAuth();
  const [businesses, setBusinesses] = useState([]);
  const [stats, setStats] = useState({ totalProducts: 0, totalReviews: 0, avgRating: 0 });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      const myBusinesses = await getBusinessesByOwner(profile.id);
      setBusinesses(myBusinesses);
      if (myBusinesses.length > 0) {
        const products = await getProductsByBusiness(myBusinesses[0].id);
        setStats({
          totalProducts: products.length,
          totalReviews: myBusinesses[0].total_reviews,
          avgRating: myBusinesses[0].rating_avg,
        });
      }
      setLoading(false);
    };
    load();
  }, []);

  const handleLogout = () => {
    Alert.alert('Logout', 'Are you sure you want to logout?', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Logout', onPress: () => signOut() },
    ]);
  };

  if (loading) return <LoadingSpinner />;

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.welcome}>Nkunzi System, {profile?.full_name}</Text>
        <Text style={styles.subtitle}>Business Owner Dashboard</Text>
      </View>

      <View style={styles.statsContainer}>
        <View style={styles.statCard}>
          <Text style={styles.statValue}>{stats.totalProducts}</Text>
          <Text style={styles.statLabel}>Products</Text>
        </View>
        <View style={styles.statCard}>
          <Text style={styles.statValue}>{stats.totalReviews}</Text>
          <Text style={styles.statLabel}>Reviews</Text>
        </View>
        <View style={styles.statCard}>
          <Text style={styles.statValue}>{stats.avgRating.toFixed(1)}</Text>
          <Text style={styles.statLabel}>Rating</Text>
        </View>
      </View>

      <TouchableOpacity style={styles.button} onPress={() => navigation.navigate('Products')}>
        <Text style={styles.buttonText}>Manage Products</Text>
      </TouchableOpacity>
      <TouchableOpacity style={styles.buttonOutline} onPress={() => navigation.navigate('Promotions')}>
        <Text style={styles.buttonOutlineText}>Manage Promotions</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
        <Text style={styles.logoutText}>Logout</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5f5f5' },
  header: { backgroundColor: '#6200ee', padding: 30, paddingTop: 50, borderBottomLeftRadius: 30, borderBottomRightRadius: 30 },
  welcome: { fontSize: 24, fontWeight: 'bold', color: '#fff' },
  subtitle: { fontSize: 14, color: '#fff', opacity: 0.9, marginTop: 5 },
  statsContainer: { flexDirection: 'row', justifyContent: 'space-around', padding: 20, marginTop: -20 },
  statCard: { backgroundColor: '#fff', padding: 15, borderRadius: 12, alignItems: 'center', flex: 0.3, elevation: 2 },
  statValue: { fontSize: 24, fontWeight: 'bold', color: '#6200ee' },
  statLabel: { fontSize: 12, color: '#666', marginTop: 5 },
  button: { backgroundColor: '#6200ee', margin: 20, padding: 15, borderRadius: 10, alignItems: 'center' },
  buttonText: { color: '#fff', fontSize: 16, fontWeight: '600' },
  buttonOutline: { borderWidth: 1, borderColor: '#6200ee', marginHorizontal: 20, padding: 15, borderRadius: 10, alignItems: 'center' },
  buttonOutlineText: { color: '#6200ee', fontSize: 16, fontWeight: '600' },
  logoutButton: { marginHorizontal: 20, marginTop: 10, marginBottom: 30, padding: 15, borderRadius: 10, alignItems: 'center', backgroundColor: '#f44336' },
  logoutText: { color: '#fff', fontSize: 16, fontWeight: '600' },
});