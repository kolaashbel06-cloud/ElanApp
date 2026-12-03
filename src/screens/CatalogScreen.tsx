import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { useStore } from '../store/useStore';
import { COLORS, TYPOGRAPHY } from '../theme';
import { Ionicons } from '@expo/vector-icons';
import { supabase } from '../lib/supabase';

const GLOW_UP_CATEGORIES = [
  {
    title: "Santé & Énergie",
    icon: "fitness",
    habits: ["Boire 2L d'eau", "Dormir 8h", "Prendre des vitamines", "Marcher 10 000 pas", "Faire 20 min de sport", "Étirements matinaux"]
  },
  {
    title: "Skincare & Beauté",
    icon: "sparkles",
    habits: ["Nettoyer son visage", "Appliquer de la crème hydratante", "Mettre de la protection solaire", "Boire une tisane détox", "Masque visage hebdo"]
  },
  {
    title: "Mental & Focus",
    icon: "brain",
    habits: ["Méditer 10 min", "Journaling (3 pages)", "Lire 10 pages", "Pas d'écran 1h avant de dormir", "Pratiquer la gratitude", "Apprendre une nouvelle chose"]
  },
  {
    title: "Style & Confiance",
    icon: "shirt",
    habits: ["Préparer sa tenue la veille", "Posture droite (Mewing)", "Soin des cheveux", "Parfum", "Sourire devant le miroir"]
  }
];

export const CatalogScreen = () => {
  const { habits, addHabit } = useStore();
  const [userId, setUserId] = useState<string | null>(null);

  useEffect(() => {
    supabase.auth.getUser().then(({ data: { user } }) => {
      if (user) setUserId(user.id);
    });
  }, []);

  const handleAdd = async (title: string) => {
    if (!userId) return;
    const alreadyExists = habits.find(h => h.title === title);
    if (alreadyExists) {
      Alert.alert("Déjà ajouté", "Cette habitude est déjà dans votre routine.");
      return;
    }
    await addHabit(userId, title);
    Alert.alert("Ajouté !", `"${title}" a été ajouté à votre routine.`);
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.headerTitle}>Catalogue Glow Up</Text>
      <Text style={styles.subtitle}>Sélectionnez les piliers à ajouter à votre routine quotidienne.</Text>

      {GLOW_UP_CATEGORIES.map((cat, index) => (
        <View key={index} style={styles.categoryBlock}>
          <View style={styles.categoryHeader}>
            <Ionicons name={cat.icon as any} size={20} color={COLORS.primary} />
            <Text style={styles.categoryTitle}>{cat.title}</Text>
          </View>
          {cat.habits.map((habit, hIndex) => (
            <TouchableOpacity key={hIndex} style={styles.habitItem} onPress={() => handleAdd(habit)}>
              <Text style={styles.habitText}>{habit}</Text>
              <Ionicons name="add-circle-outline" size={24} color={COLORS.primary} />
            </TouchableOpacity>
          ))}
        </View>
      ))}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  content: { padding: 24, paddingTop: 60, paddingBottom: 100 },
  headerTitle: { ...TYPOGRAPHY.title, fontSize: 28, marginBottom: 8 },
  subtitle: { ...TYPOGRAPHY.subtitle, marginBottom: 32 },
  categoryBlock: { marginBottom: 32 },
  categoryHeader: { flexDirection: 'row', alignItems: 'center', marginBottom: 12 },
  categoryTitle: { color: COLORS.textPrimary, fontSize: 18, fontWeight: '700', marginLeft: 8 },
  habitItem: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', backgroundColor: COLORS.surface, padding: 16, borderRadius: 12, marginBottom: 8, borderWidth: 1, borderColor: COLORS.border },
  habitText: { color: COLORS.textPrimary, fontSize: 15 },
});
