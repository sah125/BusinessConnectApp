import React, { useState, useEffect } from 'react';
import { View, Text, ScrollView, TextInput, TouchableOpacity, Alert, StyleSheet } from 'react-native';
import { getBusinessById, getProductsByBusiness, getReviewsByBusiness, addReview, logUserInteraction } from '../../services/localDatabase';
import { useAuth } from '../../contexts/AuthContext';
import RatingStars from '../../components/RatingStars';
import LoadingSpinner from '../../components/LoadingSpinner';

export default function BusinessDetailScreen({ route }) {
  const { business: propBusiness } = route.params;
  const [business, setBusiness] = useState(propBusiness);
  const [products, setProducts] = useState([]);
  const [reviews, setReviews] = useState([]);
  const [newReviewRating, setNewReviewRating] = useState(5);
  const [newReviewComment, setNewReviewComment] = useState('');
  const [loading, setLoading] = useState(true);
  const { profile } = useAuth();

  useEffect(() => {
    const load = async () => {
      const biz = await getBusinessById(business.id);
      setBusiness(biz);
      const prods = await getProductsByBusiness(business.id);
      setProducts(prods);
      const revs = await getReviewsByBusiness(business.id);
      setReviews(revs);
      setLoading(false);
      if (profile?.id) await logUserInteraction(profile.id, business.id, business.category, 'view');
    };
    load();
  }, []);

  const handleSubmitReview = async () => {
    if (!profile) { Alert.alert('Login Required', 'Please login to leave a review'); return; }
    if (!newReviewComment.trim()) { Alert.alert('Error', 'Please enter a comment'); return; }
    await addReview(business.id, profile.id, newReviewRating, newReviewComment);
    setNewReviewComment('');
    setNewReviewRating(5);
    const revs = await getReviewsByBusiness(business.id);
    setReviews(revs);
    const biz = await getBusinessById(business.id);
    setBusiness(biz);
    Alert.alert('Success', 'Review added!');
  };

  if (loading) return <LoadingSpinner />;

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.name}>{business.name}</Text>
        <RatingStars rating={business.rating_avg} size={20} />
        <Text style={styles.category}>{business.category}</Text>
        <Text style={styles.address}>📍 {business.address}</Text>
        <Text style={styles.phone}>📞 {business.phone}</Text>
        <Text style={styles.description}>{business.description}</Text>
      </View>
      {products.length > 0 && (
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Products & Services</Text>
          {products.map(product => (
            <View key={product.id} style={styles.productCard}>
              <Text style={styles.productName}>{product.name}</Text>
              <Text style={styles.productDesc}>{product.description}</Text>
              <Text style={styles.productPrice}>${product.price}</Text>
            </View>
          ))}
        </View>
      )}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Reviews ({reviews.length})</Text>
        {profile && profile.role === 'customer' && (
          <View style={styles.reviewForm}>
            <Text style={styles.reviewLabel}>Your Rating:</Text>
            <View style={styles.ratingButtons}>
              {[1,2,3,4,5].map(r => <TouchableOpacity key={r} onPress={() => setNewReviewRating(r)}><Text style={[styles.ratingButton, newReviewRating === r && styles.ratingButtonActive]}>{r}★</Text></TouchableOpacity>)}
            </View>
            <TextInput style={styles.reviewInput} placeholder="Write your review..." value={newReviewComment} onChangeText={setNewReviewComment} multiline />
            <TouchableOpacity style={styles.submitButton} onPress={handleSubmitReview}><Text style={styles.submitText}>Submit Review</Text></TouchableOpacity>
          </View>
        )}
        {reviews.map(review => (
          <View key={review.id} style={styles.reviewCard}>
            <RatingStars rating={review.rating} size={14} />
            <Text style={styles.reviewComment}>{review.comment}</Text>
            <Text style={styles.reviewDate}>{new Date(review.created_at).toLocaleDateString()}</Text>
          </View>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5f5f5' },
  header: { backgroundColor: '#fff', padding: 20, marginBottom: 10 },
  name: { fontSize: 28, fontWeight: 'bold', color: '#333', marginBottom: 10 },
  category: { fontSize: 16, color: '#6200ee', marginTop: 10 },
  address: { fontSize: 14, color: '#666', marginTop: 5 },
  phone: { fontSize: 14, color: '#666', marginTop: 5 },
  description: { fontSize: 16, color: '#444', marginTop: 15, lineHeight: 22 },
  section: { backgroundColor: '#fff', padding: 20, marginTop: 10 },
  sectionTitle: { fontSize: 20, fontWeight: 'bold', marginBottom: 15, color: '#333' },
  productCard: { borderBottomWidth: 1, borderBottomColor: '#eee', paddingVertical: 10 },
  productName: { fontSize: 16, fontWeight: '600' },
  productDesc: { fontSize: 14, color: '#666', marginTop: 4 },
  productPrice: { fontSize: 16, color: '#6200ee', fontWeight: 'bold', marginTop: 6 },
  reviewForm: { backgroundColor: '#f9f9f9', padding: 15, borderRadius: 10, marginBottom: 20 },
  reviewLabel: { fontSize: 14, fontWeight: '500', marginBottom: 8 },
  ratingButtons: { flexDirection: 'row', marginBottom: 12 },
  ratingButton: { fontSize: 20, marginRight: 12, color: '#ccc' },
  ratingButtonActive: { color: '#FFD700' },
  reviewInput: { borderWidth: 1, borderColor: '#ddd', borderRadius: 8, padding: 10, minHeight: 80, textAlignVertical: 'top', marginBottom: 12 },
  submitButton: { backgroundColor: '#6200ee', padding: 12, borderRadius: 8, alignItems: 'center' },
  submitText: { color: '#fff', fontWeight: '600' },
  reviewCard: { borderBottomWidth: 1, borderBottomColor: '#eee', paddingVertical: 12 },
  reviewComment: { fontSize: 14, color: '#444', marginTop: 6 },
  reviewDate: { fontSize: 12, color: '#999', marginTop: 6 },
});