import React from 'react';
import { View, Text, StyleSheet, SafeAreaView, Image, TouchableOpacity, ScrollView, Alert } from 'react-native';
import { useStore } from '../store/useStore';
import { COLORS, TYPOGRAPHY } from '../theme';
import { Ionicons } from '@expo/vector-icons';
import { supabase } from '../lib/supabase';

export const ProfileScreen = ({ navigation }: any) => {
  const { username, avatarUrl, reset } = useStore();

  const confirmLogout = () => {
    Alert.alert(
      "Déconnexion",
      "Voulez-vous vraiment vous déconnecter ? Vos routines sont sauvegardées.",
      [
        { text: "Annuler", style: "cancel" },
        { text: "Se déconnecter", style: "destructive", onPress: handleLogout }
      ]
    );
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
    reset();
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        <TouchableOpacity style={styles.avatarContainer} onPress={() => navigation.navigate('EditProfile')}>
          {avatarUrl ? (
            <Image source={{ uri: avatarUrl }} style={styles.avatar} />
          ) : (
            <View style={styles.avatarPlaceholder}>
              <Ionicons name="person" size={40} color={COLORS.textSecondary} />
            </View>
          )}
          <View style={styles.editBadge}>
            <Ionicons name="pencil" size={12} color="#FFF" />
          </View>
        </TouchableOpacity>
        
        <Text style={styles.name}>{username}</Text>
        <Text style={styles.subtitle}>Membre d'Élan</Text>

        <View style={styles.settingsCard}>
          <TouchableOpacity style={styles.settingItem} onPress={() => navigation.navigate('EditProfile')}>
            <Text style={styles.settingText}>Modifier le profil</Text>
            <Ionicons name="chevron-forward" size={20} color={COLORS.textSecondary} />
          </TouchableOpacity>
          <TouchableOpacity style={styles.settingItem}>
            <Text style={styles.settingText}>Notifications</Text>
            <Ionicons name="chevron-forward" size={20} color={COLORS.textSecondary} />
          </TouchableOpacity>
          <TouchableOpacity style={[styles.settingItem, { borderBottomWidth: 0 }]} onPress={confirmLogout}>
            <Text style={[styles.settingText, { color: COLORS.primary }]}>Se déconnecter</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  content: { padding: 24, alignItems: 'center', paddingTop: 60 },
  avatarContainer: { position: 'relative', marginBottom: 16 },
  avatar: { width: 100, height: 100, borderRadius: 50 },
  avatarPlaceholder: { width: 100, height: 100, borderRadius: 50, backgroundColor: COLORS.surface, justifyContent: 'center', alignItems: 'center', borderWidth: 1, borderColor: COLORS.border },
  editBadge: { position: 'absolute', bottom: 0, right: 0, backgroundColor: COLORS.primary, width: 28, height: 28, borderRadius: 14, justifyContent: 'center', alignItems: 'center', borderWidth: 2, borderColor: COLORS.background },
  name: { ...TYPOGRAPHY.title, fontSize: 24 },
  subtitle: { ...TYPOGRAPHY.subtitle, marginBottom: 40 },
  settingsCard: { width: '100%', backgroundColor: COLORS.surface, borderRadius: 16, paddingHorizontal: 20, borderWidth: 1, borderColor: COLORS.border },
  settingItem: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: 16, borderBottomWidth: 1, borderBottomColor: COLORS.border },
  settingText: { color: COLORS.textPrimary, fontSize: 16 }
});
