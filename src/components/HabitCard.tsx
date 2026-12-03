import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { COLORS, GRADIENTS } from '../theme';

interface Props {
  title: string;
  isCompleted: boolean;
  onToggle: () => void;
}

export const HabitCard: React.FC<Props> = ({ title, isCompleted, onToggle }) => {
  return (
    <TouchableOpacity activeOpacity={0.8} onPress={onToggle} style={styles.container}>
      <View style={styles.content}>
        <Text style={[styles.title, isCompleted && styles.titleCompleted]}>{title}</Text>
        {isCompleted ? (
          <LinearGradient colors={GRADIENTS.primary} style={styles.checkCircle}>
            <Ionicons name="checkmark" size={18} color="#FFF" />
          </LinearGradient>
        ) : (
          <View style={styles.emptyCircle} />
        )}
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: COLORS.surface,
    borderRadius: 16,
    padding: 20,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  content: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  title: { color: COLORS.textPrimary, fontSize: 16, fontWeight: '600' },
  titleCompleted: { color: COLORS.textSecondary, textDecorationLine: 'line-through' },
  checkCircle: { width: 28, height: 28, borderRadius: 14, justifyContent: 'center', alignItems: 'center' },
  emptyCircle: { width: 28, height: 28, borderRadius: 14, borderWidth: 2, borderColor: COLORS.border },
});
