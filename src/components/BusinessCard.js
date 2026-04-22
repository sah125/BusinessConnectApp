import React from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';
import RatingStars from './RatingStars';

export default function BusinessCard({ business, onPress }) {
  return (
    <TouchableOpacity style={styles.card} onPress={onPress}>
                <Image
                source={
                    business.logo_url
                    ? { uri: business.logo_url }
                    : require('../../assets/placeholder.png')
                }
                style={styles.logo}
                />
      <View style={styles.info}>
        <Text style={styles.name} numberOfLines={1}>{business.name}</Text>
        <RatingStars rating={business.rating_avg || 0} size={14} />
        <Text style={styles.category}>{business.category}</Text>
        <Text style={styles.location} numberOfLines={1}>📍 {business.address}</Text>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: { backgroundColor: '#fff', borderRadius: 12, marginRight: 15, width: 200, padding: 12, elevation: 3 },
  logo: { width: '100%', height: 120, borderRadius: 8, backgroundColor: '#f0f0f0' },
  info: { marginTop: 10 },
  name: { fontSize: 16, fontWeight: 'bold', color: '#333' },
  category: { fontSize: 12, color: '#666', marginTop: 4 },
  location: { fontSize: 11, color: '#999', marginTop: 4 },
});