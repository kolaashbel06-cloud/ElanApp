import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, SafeAreaView, Platform } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, GRADIENTS } from '../theme';

export const LoginScreen = ({ navigation }: any) => {
  return (
    <LinearGradient colors={GRADIENTS.dark} style={styles.container}>
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.topSection}>
          <View style={styles.logoContainer}>
            <Text style={styles.logoText}>É</Text>
            <View style={styles.spark} />
          </View>
          <Text style={styles.title}>Élan</Text>
          <Text style={styles.subtitle}>Votre routine. Votre évolution.</Text>
        </View>

        <View style={styles.bottomSection}>
          <TouchableOpacity onPress={() => navigation.navigate('Main')}>
            <LinearGradient colors={GRADIENTS.primary} style={styles.primaryButton}>
              <Text style={styles.buttonText}>Commencer l'expérience</Text>
              <Ionicons name="arrow-forward" size={20} color="#FFF" style={{ marginLeft: 8 }} />
            </LinearGradient>
          </TouchableOpacity>

          <TouchableOpacity style={styles.secondaryButton}>
            <Ionicons name="logo-google" size={20} color={COLORS.textPrimary} />
            <Text style={styles.secondaryButtonText}>Continuer avec Google</Text>
          </TouchableOpacity>

          <Text style={styles.legalText}>
            En continuant, vous acceptez nos{' '}
            <Text style={styles.linkText} onPress={() => {}}>Conditions d'utilisation</Text> et notre{' '}
            <Text style={styles.linkText} onPress={() => {}}>Politique de confidentialité</Text>.
          </Text>
        </View>
      </SafeAreaView>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 },
  safeArea: { flex: 1, justifyContent: 'space-between', padding: 24, paddingTop: Platform.OS === 'android' ? 50 : 0 },
  topSection: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  logoContainer: { alignItems: 'center', marginBottom: 20 },
  logoText: { fontSize: 100, fontWeight: '900', color: '#FFF', fontStyle: 'italic' },
  spark: { position: 'absolute', top: 10, right: -20, width: 15, height: 15, backgroundColor: COLORS.primary, borderRadius: 8, shadowColor: COLORS.primary, shadowOpacity: 1, shadowRadius: 10 },
  title: { fontSize: 42, fontWeight: '800', color: '#FFF', letterSpacing: -1 },
  subtitle: { fontSize: 16, color: COLORS.textSecondary, marginTop: 8 },
  bottomSection: { width: '100%', paddingBottom: 20 },
  primaryButton: { flexDirection: 'row', height: 56, borderRadius: 16, justifyContent: 'center', alignItems: 'center', marginBottom: 16 },
  buttonText: { color: '#FFF', fontSize: 16, fontWeight: '700' },
  secondaryButton: { flexDirection: 'row', height: 56, borderRadius: 16, borderWidth: 1, borderColor: COLORS.border, justifyContent: 'center', alignItems: 'center', backgroundColor: COLORS.surface, marginBottom: 12 },
  secondaryButtonText: { color: COLORS.textPrimary, fontSize: 16, fontWeight: '600', marginLeft: 8 },
  legalText: { textAlign: 'center', fontSize: 11, color: COLORS.textSecondary, lineHeight: 16, paddingHorizontal: 10, marginTop: 12 },
  linkText: { color: COLORS.primary, fontWeight: '600' },
});
