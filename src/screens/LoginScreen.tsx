import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, SafeAreaView, Platform, TextInput, Alert, KeyboardAvoidingView } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, GRADIENTS } from '../theme';
import { supabase } from '../lib/supabase';
import * as WebBrowser from 'expo-web-browser';
import * as AuthSession from 'expo-auth-session';

WebBrowser.maybeCompleteAuthSession();

export const LoginScreen = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLogin, setIsLogin] = useState(true);
  const [loading, setLoading] = useState(false);

  const handleAuth = async () => {
    if (!email || !password) {
      Alert.alert("Erreur", "Veuillez remplir tous les champs.");
      return;
    }
    setLoading(true);
    const { error } = isLogin 
      ? await supabase.auth.signInWithPassword({ email, password })
      : await supabase.auth.signUp({ email, password });

    if (error) Alert.alert("Erreur", error.message);
    setLoading(false);
  };

  const handleOAuth = async (provider: 'google' | 'discord') => {
    try {
      const redirectUrl = AuthSession.makeRedirectUri({ scheme: 'elanapp' });
      const { data, error } = await supabase.auth.signInWithOAuth({
        provider,
        options: { redirectTo: redirectUrl }
      });
      if (error) throw error;
      if (data?.url) {
        const result = await WebBrowser.openAuthSessionAsync(data.url, redirectUrl);
        if (result.type === 'success') {
          const { url } = result;
          // Extraction des tokens depuis l'URL (géré par Supabase JS normalement)
          await supabase.auth.getSessionFromUrl({ url });
        }
      }
    } catch (err: any) {
      Alert.alert("Erreur", err.message || "La connexion via ce réseau n'est pas encore configurée.");
    }
  };

  return (
    <LinearGradient colors={GRADIENTS.dark} style={styles.container}>
      <SafeAreaView style={styles.safeArea}>
        <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={styles.keyboardView}>
          
          <View style={styles.topSection}>
            <View style={styles.logoContainer}>
              <Text style={styles.logoText}>É</Text>
              <View style={styles.spark} />
            </View>
            <Text style={styles.title}>Élan</Text>
            <Text style={styles.subtitle}>Votre routine. Votre évolution.</Text>
          </View>

          <View style={styles.formSection}>
            <TextInput
              style={styles.input}
              placeholder="Email"
              placeholderTextColor={COLORS.textSecondary}
              value={email}
              onChangeText={setEmail}
              autoCapitalize="none"
              keyboardType="email-address"
            />
            <TextInput
              style={styles.input}
              placeholder="Mot de passe"
              placeholderTextColor={COLORS.textSecondary}
              value={password}
              onChangeText={setPassword}
              secureTextEntry
            />

            <TouchableOpacity onPress={handleAuth} disabled={loading}>
              <LinearGradient colors={GRADIENTS.primary} style={styles.primaryButton}>
                <Text style={styles.buttonText}>
                  {loading ? 'Chargement...' : (isLogin ? 'Se connecter' : "S'inscrire")}
                </Text>
              </LinearGradient>
            </TouchableOpacity>

            <View style={styles.dividerContainer}>
              <View style={styles.divider} />
              <Text style={styles.dividerText}>OU</Text>
              <View style={styles.divider} />
            </View>

            <View style={styles.oauthRow}>
              <TouchableOpacity style={styles.oauthButton} onPress={() => handleOAuth('google')}>
                <Ionicons name="logo-google" size={24} color={COLORS.textPrimary} />
              </TouchableOpacity>
              <TouchableOpacity style={styles.oauthButton} onPress={() => handleOAuth('discord')}>
                <Ionicons name="logo-discord" size={24} color={COLORS.textPrimary} />
              </TouchableOpacity>
            </View>

            <TouchableOpacity onPress={() => setIsLogin(!isLogin)} style={styles.switchButton}>
              <Text style={styles.switchText}>
                {isLogin ? "Pas encore de compte ? S'inscrire" : "Déjà un compte ? Se connecter"}
              </Text>
            </TouchableOpacity>

            <Text style={styles.legalText}>
              En continuant, vous acceptez nos{' '}
              <Text style={styles.linkText} onPress={() => {}}>Conditions d'utilisation</Text> et notre{' '}
              <Text style={styles.linkText} onPress={() => {}}>Politique de confidentialité</Text>.
            </Text>
          </View>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 },
  safeArea: { flex: 1, paddingTop: Platform.OS === 'android' ? 30 : 0 },
  keyboardView: { flex: 1, justifyContent: 'space-between', padding: 24 },
  topSection: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  logoContainer: { alignItems: 'center', marginBottom: 10 },
  logoText: { fontSize: 80, fontWeight: '900', color: '#FFF', fontStyle: 'italic' },
  spark: { position: 'absolute', top: 5, right: -15, width: 12, height: 12, backgroundColor: COLORS.primary, borderRadius: 6, shadowColor: COLORS.primary, shadowOpacity: 1, shadowRadius: 10 },
  title: { fontSize: 36, fontWeight: '800', color: '#FFF', letterSpacing: -1 },
  subtitle: { fontSize: 14, color: COLORS.textSecondary, marginTop: 5 },
  formSection: { width: '100%', paddingBottom: 20 },
  input: { backgroundColor: COLORS.surface, borderRadius: 16, padding: 18, color: COLORS.textPrimary, borderWidth: 1, borderColor: COLORS.border, marginBottom: 12 },
  primaryButton: { flexDirection: 'row', height: 56, borderRadius: 16, justifyContent: 'center', alignItems: 'center', marginTop: 8 },
  buttonText: { color: '#FFF', fontSize: 16, fontWeight: '700' },
  dividerContainer: { flexDirection: 'row', alignItems: 'center', marginVertical: 20 },
  divider: { flex: 1, height: 1, backgroundColor: COLORS.border },
  dividerText: { color: COLORS.textSecondary, paddingHorizontal: 10, fontSize: 12 },
  oauthRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 20 },
  oauthButton: { flex: 1, height: 56, borderRadius: 16, borderWidth: 1, borderColor: COLORS.border, justifyContent: 'center', alignItems: 'center', backgroundColor: COLORS.surface, marginHorizontal: 5 },
  switchButton: { alignItems: 'center', marginTop: 16 },
  switchText: { color: COLORS.primary, fontSize: 14, fontWeight: '600' },
  legalText: { textAlign: 'center', fontSize: 11, color: COLORS.textSecondary, lineHeight: 16, paddingHorizontal: 10, marginTop: 24 },
  linkText: { color: COLORS.primary, fontWeight: '600' },
});
