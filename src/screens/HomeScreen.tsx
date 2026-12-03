import React from 'react';
import { View, Text, StyleSheet, ScrollView, SafeAreaView, Platform, TouchableOpacity } from 'react-native';
import { useStore } from '../store/useStore';
import { HabitCard } from '../components/HabitCard';
import { AdBanner } from '../components/AdBanner';
import { COLORS, TYPOGRAPHY } from '../theme';
import { Ionicons } from '@expo/vector-icons';

export const HomeScreen = ({ navigation }: any) => {
  const { habits, toggleHabit } = useStore();
  const today = new Date().toISOString().split('T')[0];
  const progress = habits.filter(h => h.completedDates.includes(today)).length;
  const total = habits.length;

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.header}>
          <View>
            <Text style={styles.greeting}>Bonjour,</Text>
            <Text style={styles.title}>Prêt pour votre Glow Up ?</Text>
          </View>
          <TouchableOpacity onPress={() => navigation.navigate('Profile')}>
             <Ionicons name="person-circle-outline" size={40} color={COLORS.primary} />
          </TouchableOpacity>
        </View>

        <View style={styles.progressCard}>
          <Text style={styles.progressText}>Progression du jour</Text>
          <Text style={styles.progressNumber}>{progress} <Text style={styles.progressTotal}>/ {total}</Text></Text>
          <View style={styles.progressBarBg}>
            <View style={[styles.progressBarFill, { width: `${(progress / (total || 1)) * 100}%` }]} />
          </View>
        </View>

        <Text style={styles.sectionTitle}>Vos habitudes</Text>
        
        {habits.map((habit) => (
          <HabitCard 
            key={habit.id} 
            title={habit.title} 
            isCompleted={habit.completedDates.includes(today)}
            onToggle={() => toggleHabit(habit.id, today)}
          />
        ))}

        <AdBanner />
      </ScrollView>
    </SafeAreaView>
  );
};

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
  sectionTitle: { ...TYPOGRAPHY.subtitle, marginBottom: 16, fontWeight: '600' }
});
