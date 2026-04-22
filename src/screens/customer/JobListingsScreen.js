import React, { useState, useEffect } from 'react';
import {
  View, Text, FlatList, TouchableOpacity, StyleSheet,
  Alert, Modal, TextInput, ScrollView
} from 'react-native';
import { getAllJobs, applyForJob } from '../../services/jobDatabase';
import { useAuth } from '../../contexts/AuthContext';
import LoadingSpinner from '../../components/LoadingSpinner';

export default function JobListingsScreen({ navigation }) {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedJob, setSelectedJob] = useState(null);
  const [modalVisible, setModalVisible] = useState(false);
  const [applicantName, setApplicantName] = useState('');
  const [applicantEmail, setApplicantEmail] = useState('');
  const [coverLetter, setCoverLetter] = useState('');
  const { profile } = useAuth();

  useEffect(() => {
    loadJobs();
  }, []);

  const loadJobs = async () => {
    const allJobs = await getAllJobs();
    setJobs(allJobs);
    setLoading(false);
  };

  const handleApply = (job) => {
    setSelectedJob(job);
    setApplicantName(profile?.full_name || '');
    setApplicantEmail(profile?.email || '');
    setCoverLetter('');
    setModalVisible(true);
  };

  const submitApplication = async () => {
    if (!applicantName || !applicantEmail) {
      Alert.alert('Error', 'Please fill your name and email');
      return;
    }
    await applyForJob(profile.id, selectedJob.id, {
      applicantName,
      applicantEmail,
      coverLetter,
    });
    Alert.alert('Success', `Applied for ${selectedJob.title} successfully!`);
    setModalVisible(false);
  };

  const renderJobCard = ({ item }) => (
    <TouchableOpacity style={styles.jobCard} onPress={() => handleApply(item)}>
      <Text style={styles.jobTitle}>{item.title}</Text>
      <Text style={styles.orgName}>{item.organization}</Text>
      <Text style={styles.location}>📍 {item.location}</Text>
      <Text style={styles.role} numberOfLines={2}>{item.role}</Text>
      <TouchableOpacity style={styles.applyButton} onPress={() => handleApply(item)}>
        <Text style={styles.applyButtonText}>Apply Now</Text>
      </TouchableOpacity>
    </TouchableOpacity>
  );

  if (loading) return <LoadingSpinner />;

  return (
    <View style={styles.container}>
      <FlatList
        data={jobs}
        keyExtractor={(item) => item.id}
        renderItem={renderJobCard}
        contentContainerStyle={styles.list}
      />

      {/* Application Modal */}
      <Modal visible={modalVisible} animationType="slide" transparent>
        <View style={styles.modalOverlay}>
          <ScrollView style={styles.modalContent}>
            <Text style={styles.modalTitle}>Apply for {selectedJob?.title}</Text>
            <Text style={styles.modalSubtitle}>{selectedJob?.organization}</Text>

            <Text style={styles.label}>Your Name</Text>
            <TextInput style={styles.input} value={applicantName} onChangeText={setApplicantName} />

            <Text style={styles.label}>Your Email</Text>
            <TextInput style={styles.input} value={applicantEmail} onChangeText={setApplicantEmail} keyboardType="email-address" />

            <Text style={styles.label}>Cover Letter (optional)</Text>
            <TextInput style={[styles.input, { height: 100 }]} value={coverLetter} onChangeText={setCoverLetter} multiline placeholder="Tell us why you're a good fit..." />

            <View style={styles.modalButtons}>
              <TouchableOpacity style={styles.cancelModal} onPress={() => setModalVisible(false)}>
                <Text>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.submitModal} onPress={submitApplication}>
                <Text style={{ color: '#fff' }}>Submit Application</Text>
              </TouchableOpacity>
            </View>
          </ScrollView>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5f5f5' },
  list: { padding: 15 },
  jobCard: { backgroundColor: '#fff', borderRadius: 12, padding: 15, marginBottom: 15, elevation: 2 },
  jobTitle: { fontSize: 18, fontWeight: 'bold', color: '#6200ee' },
  orgName: { fontSize: 14, color: '#333', marginTop: 4, fontWeight: '500' },
  location: { fontSize: 12, color: '#666', marginTop: 4 },
  role: { fontSize: 14, color: '#444', marginTop: 8 },
  applyButton: { backgroundColor: '#6200ee', paddingVertical: 10, borderRadius: 8, alignItems: 'center', marginTop: 12 },
  applyButtonText: { color: '#fff', fontWeight: '600' },
  modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.5)', justifyContent: 'center', alignItems: 'center' },
  modalContent: { backgroundColor: '#fff', width: '90%', maxHeight: '80%', padding: 20, borderRadius: 12 },
  modalTitle: { fontSize: 20, fontWeight: 'bold', marginBottom: 5 },
  modalSubtitle: { fontSize: 14, color: '#666', marginBottom: 15 },
  label: { fontSize: 14, fontWeight: '600', marginTop: 12, marginBottom: 5 },
  input: { borderWidth: 1, borderColor: '#ddd', borderRadius: 8, padding: 12, marginBottom: 10 },
  modalButtons: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 20, marginBottom: 30 },
  cancelModal: { flex: 1, alignItems: 'center', padding: 12, marginRight: 10, borderWidth: 1, borderColor: '#ddd', borderRadius: 8 },
  submitModal: { flex: 1, backgroundColor: '#6200ee', alignItems: 'center', padding: 12, borderRadius: 8 },
});