import React, { useState } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity, Alert, Image, SafeAreaView, ActivityIndicator } from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import { useStore } from '../store/useStore';
import { COLORS, GRADIENTS } from '../theme';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { supabase } from '../lib/supabase';

export const EditProfileScreen = ({ navigation }: any) => {
  const { username, avatarUrl, lastUsernameChange, updateProfile } = useStore();
  const [newUsername, setNewUsername] = useState(username);
  const [newAvatar, setNewAvatar] = useState<string | null>(avatarUrl);
  const [loading, setLoading] = useState(false);

  const canChangeName = () => {
    if (!lastUsernameChange) return true;
    const sevenDays = 7 * 24 * 60 * 60 * 1000;
    return Date.now() - new Date(lastUsernameChange).getTime() > sevenDays;
  };

  const pickImage = async () => {
    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.5,
    });
    if (!result.canceled && result.assets[0].uri) {
      setNewAvatar(result.assets[0].uri);
    }
  };

  const handleSave = async () => {
    if (newUsername !== username && !canChangeName()) {
      Alert.alert("Erreur", "Vous ne pouvez changer de nom qu'une fois tous les 7 jours.");
      return;
    }

    setLoading(true);
    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) return;

      let finalAvatarUrl = avatarUrl;

      // Si l'image a changé, on l'upload
      if (newAvatar && newAvatar !== avatarUrl) {
        const response = await fetch(newAvatar);
        const blob = await response.blob();
        const arrayBuffer = await new Response(blob).arrayBuffer();
        
        const fileExt = newAvatar.split('.').pop();
        const fileName = `${user.id}-${Date.now()}.${fileExt}`;

        const { error: uploadError } = await supabase.storage
          .from('avatars')
          .upload(fileName, arrayBuffer, { contentType: `image/${fileExt}` });

        if (uploadError) throw uploadError;

        const { data: { publicUrl } } = supabase.storage.from('avatars').getPublicUrl(fileName);
        finalAvatarUrl = publicUrl;
      }

      await updateProfile(user.id, newUsername, finalAvatarUrl || '');
      navigation.goBack();
    } catch (error: any) {
      Alert.alert("Erreur", error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={24} color={COLORS.textPrimary} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Modifier le profil</Text>
        <View style={{ width: 24 }} />
      </View>

      <View style={styles.content}>
        <TouchableOpacity onPress={pickImage} style={styles.avatarContainer}>
          {newAvatar ? (
            <Image source={{ uri: newAvatar }} style={styles.avatar} />
          ) : (
            <View style={styles.avatarPlaceholder}>
              <Ionicons name="camera" size={30} color={COLORS.textSecondary} />
            </View>
          )}
        </TouchableOpacity>

        <Text style={styles.label}>Nom d'utilisateur</Text>
        <TextInput
          style={[styles.input, !canChangeName() && { opacity: 0.5 }]}
          value={newUsername}
          onChangeText={setNewUsername}
          editable={canChangeName()}
        />
        {!canChangeName() && (
          <Text style={styles.warningText}>Modifiable dans 7 jours.</Text>
        )}

        <TouchableOpacity onPress={handleSave} disabled={loading}>
          <LinearGradient colors={GRADIENTS.primary} style={styles.saveButton}>
            {loading ? <ActivityIndicator color="#FFF" /> : <Text style={styles.saveButtonText}>Enregistrer</Text>}
          </LinearGradient>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 24, paddingTop: 50 },
  headerTitle: { color: COLORS.textPrimary, fontSize: 18, fontWeight: '700' },
  content: { padding: 24, alignItems: 'center' },
  avatarContainer: { marginBottom: 32 },
  avatar: { width: 120, height: 120, borderRadius: 60 },
  avatarPlaceholder: { width: 120, height: 120, borderRadius: 60, backgroundColor: COLORS.surface, justifyContent: 'center', alignItems: 'center', borderWidth: 1, borderColor: COLORS.border },
  label: { alignSelf: 'flex-start', color: COLORS.textSecondary, marginBottom: 8 },
  input: { width: '100%', backgroundColor: COLORS.surface, borderRadius: 12, padding: 16, color: COLORS.textPrimary, borderWidth: 1, borderColor: COLORS.border, marginBottom: 8 },
  warningText: { color: COLORS.primary, fontSize: 12, alignSelf: 'flex-start', marginBottom: 16 },
  saveButton: { width: '100%', height: 56, borderRadius: 16, justifyContent: 'center', alignItems: 'center', marginTop: 24 },
  saveButtonText: { color: '#FFF', fontSize: 16, fontWeight: '700' },
});
