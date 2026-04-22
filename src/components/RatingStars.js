import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';

export default function RatingStars({ rating, size = 16, showNumber = true }) {
  const fullStars = Math.floor(rating);
  const hasHalfStar = rating % 1 >= 0.5;
  const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0);
  return (
    <View style={styles.container}>
      {[...Array(fullStars)].map((_, i) => <Icon key={`full-${i}`} name="star" size={size} color="#FFD700" />)}
      {hasHalfStar && <Icon name="star-half" size={size} color="#FFD700" />}
      {[...Array(emptyStars)].map((_, i) => <Icon key={`empty-${i}`} name="star-border" size={size} color="#FFD700" />)}
      {showNumber && <Text style={[styles.ratingText, { fontSize: size }]}>({rating.toFixed(1)})</Text>}
    </View>
  );
}
const styles = StyleSheet.create({
  container: { flexDirection: 'row', alignItems: 'center' },
  ratingText: { marginLeft: 5, color: '#666' },
});