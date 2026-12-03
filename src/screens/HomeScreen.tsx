import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, SafeAreaView, Platform, TouchableOpacity, Modal, TextInput, Alert, KeyboardAvoidingView } from 'react-native';
import { useStore } from '../store/useStore';
import { HabitCard } from '../components/HabitCard';
import { AdBanner } from '../components/AdBanner';
import { Toast } from '../components/Toast';
import { COLORS, GRADIENTS, TYPOGRAPHY } from '../theme';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { supabase } from '../lib/supabase';

export const HomeScreen = ({ navigation }: any) => {
  const { habits, toggleHabit, addHabit, fetchData } = useStore();
  const [modalVisible, setModalVisible] = useState(false);
  const [newHabitTitle, setNewHabitTitle] = useState('');
  const [userId, setUserId] = useState<string | null>(null);
  
  // État pour le Toast
  const [toastVisible, setToastVisible] = useState(false);
  const [toastMessage, setToastMessage] = useState('');

  const today = new Date().toISOString().split('T')[0];

  useEffect(() => {
    supabase.auth.getUser().then(({ data: { user } }) => {
      if (user) {
        setUserId(user.id);
        fetchData(user.id);
      }
    });
  }, []);

  const handleAddHabit = async () => {
    if (newHabitTitle.trim() === '' || !userId) return;
    await addHabit(userId, newHabitTitle.trim());
    setNewHabitTitle('');
    setModalVisible(false);
  };

  const handleToggle = (habitId: string, isCompleted: boolean) => {
    toggleHabit(habitId, today);
    if (!isCompleted) {
      setToastMessage("Bien joué ! Continuez comme ça. ✨");
      setToastVisible(true);
    }
  };

  const progress = habits.filter(h => h.completed_dates.includes(today)).length;
  const total = habits.length;

  return (
    <SafeAreaView style={styles.container}>
      <Toast message={toastMessage} visible={toastVisible} onHide={() => setToastVisible(false)} />
      
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.header}>
          <View>
            <Text style={styles.greeting}>Bonjour,</Text>
            <Text style={styles.title}>Prêt pour votre Glow Up ?</Text>
          </View>
          <TouchableOpacity onPress={() => navigation.navigate('Profil')}>
             <Ionicons name="person-circle-outline" size={40} color={COLORS.primary} />
          </TouchableOpacity>
        </View>

        <View style={styles.progressCard}>
          <Text style={styles.progressText}>Progression du jour</Text>
          <Text style={styles.progressNumber}>{progress} <Text style={styles.progressTotal}>/ {total}</Text></Text>
          <View style={styles.progressBarBg}>
            <View style={[styles.progressBarFill, { width: `${total === 0 ? 0 : (progress / total) * 100}%` }]} />
          </View>
        </View>

        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Vos habitudes</Text>
          <TouchableOpacity onPress={() => setModalVisible(true)} style={styles.addButton}>
            <Ionicons name="add" size={24} color={COLORS.background} />
          </TouchableOpacity>
        </View>
        
        {habits.length === 0 && <Text style={styles.emptyText}>Aucune habitude. Allez voir le catalogue !</Text>}

        {habits.map((habit) => (
          <HabitCard 
            key={habit.id} 
            title={habit.title} 
            isCompleted={habit.completed_dates.includes(today)}
            onToggle={() => handleToggle(habit.id, habit.completed_dates.includes(today))}
          />
        ))}

        <AdBanner />
      </ScrollView>

      <Modal visible={modalVisible} transparent animationType="slide">
        <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={styles.modalContainer}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Nouvelle habitude</Text>
            <TextInput
              style={styles.input}
              placeholder="Ex: Boire 1L d'eau..."
              placeholderTextColor={COLORS.textSecondary}
              value={newHabitTitle}
              onChangeText={setNewHabitTitle}
              autoFocus
            />
            <View style={styles.modalButtons}>
              <TouchableOpacity style={styles.cancelButton} onPress={() => setModalVisible(false)}>
                <Text style={styles.cancelText}>Annuler</Text>
              </TouchableOpacity>
              <TouchableOpacity onPress={handleAddHabit}>
                <LinearGradient colors={GRADIENTS.primary} style={styles.saveButton}>
                  <Text style={styles.saveText}>Ajouter</Text>
                </LinearGradient>
              </TouchableOpacity>
            </View>
          </View>
        </KeyboardAvoidingView>
      </Modal>
    </SafeAreaView>
  );
};
// ... (Les styles restent les mêmes que la version précédente, je les omet pour la lisibilité mais tu dois les garder)
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  content: { padding: 24, paddingTop: Platform.OS === 'android' ? 50 : 0 },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 },
  greeting: { ...TYPOGRAPHY.subtitle, marginBottom: 4 },
  title: { ...TYPOGRAPHY.title, fontSize: 24 },
  progressCard: { backgroundColor: COLORS.surface, borderRadius: 20, padding: 24, marginBottom: 32, borderWidth: 1, borderColor: COLORS.border },
  progressText: { color: COLORS.textSecondary, fontSize: 14, marginBottom: 8 },
  progressNumber: { color: COLORS.primary, fontSize: 36, fontWeight: '800' },
  progressTotal: { color: COLORS.textSecondary, fontSize: 20 },
  progressBarBg: { height: 6, backgroundColor: COLORS.border, borderRadius: 3, marginTop: 16, overflow: 'hidden' },
  progressBarFill: { height: '100%', backgroundColor: COLORS.primary, borderRadius: 3 },
  sectionHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 },
  sectionTitle: { ...TYPOGRAPHY.subtitle, fontWeight: '600' },
  addButton: { backgroundColor: COLORS.primary, width: 32, height: 32, borderRadius: 16, justifyContent: 'center', alignItems: 'center' },
  emptyText: { color: COLORS.textSecondary, textAlign: 'center', marginTop: 20 },
  modalContainer: { flex: 1, justifyContent: 'flex-end', backgroundColor: 'rgba(0,0,0,0.7)' },
  modalContent: { backgroundColor: COLORS.surface, padding: 24, borderTopLeftRadius: 24, borderTopRightRadius: 24 },
  modalTitle: { color: COLORS.textPrimary, fontSize: 20, fontWeight: '700', marginBottom: 16 },
  input: { backgroundColor: COLORS.background, borderRadius: 12, padding: 16, color: COLORS.textPrimary, borderWidth: 1, borderColor: COLORS.border, marginBottom: 24 },
  modalButtons: { flexDirection: 'row', justifyContent: 'flex-end', alignItems: 'center' },
  cancelButton: { marginRight: 16 },
  cancelText: { color: COLORS.textSecondary, fontSize: 16, fontWeight: '600' },
  saveButton: { paddingHorizontal: 24, paddingVertical: 12, borderRadius: 12 },
  saveText: { color: '#FFF', fontSize: 16, fontWeight: '700' },
});
