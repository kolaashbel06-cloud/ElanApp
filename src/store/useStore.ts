import { create } from 'zustand';
import { supabase } from '../lib/supabase';

export interface Habit {
  id: string;
  title: string;
  completed_dates: string[];
}

interface AppState {
  habits: Habit[];
  username: string;
  avatarUrl: string | null;
  lastUsernameChange: string | null;
  fetchData: (userId: string) => Promise<void>;
  addHabit: (userId: string, title: string) => Promise<void>;
  toggleHabit: (habitId: string, date: string) => Promise<void>;
  updateProfile: (userId: string, username: string, avatarUrl: string) => Promise<void>;
  reset: () => void;
}

export const useStore = create<AppState>((set, get) => ({
  habits: [],
  username: 'Utilisateur Élan',
  avatarUrl: null,
  lastUsernameChange: null,

  fetchData: async (userId) => {
    // Récupérer le profil
    const { data: profile } = await supabase.from('profiles').select('*').eq('id', userId).single();
    if (profile) {
      set({ username: profile.username, avatarUrl: profile.avatar_url, lastUsernameChange: profile.last_username_change });
    } else {
      // Créer le profil s'il n'existe pas
      await supabase.from('profiles').insert({ id: userId, username: 'Utilisateur Élan' });
    }

    // Récupérer les habitudes
    const { data: habits } = await supabase.from('habits').select('*').eq('user_id', userId).order('created_at');
    if (habits) set({ habits });
  },

  addHabit: async (userId, title) => {
    const { data } = await supabase.from('habits').insert({ user_id: userId, title }).select().single();
    if (data) set((state) => ({ habits: [...state.habits, data] }));
  },

  toggleHabit: async (habitId, date) => {
    const habit = get().habits.find(h => h.id === habitId);
    if (!habit) return;

    const isCompleted = habit.completed_dates.includes(date);
    const newDates = isCompleted 
      ? habit.completed_dates.filter(d => d !== date)
      : [...habit.completed_dates, date];

    // Mise à jour locale instantanée (Optimistic UI)
    set((state) => ({
      habits: state.habits.map(h => h.id === habitId ? { ...h, completed_dates: newDates } : h)
    }));

    // Mise à jour dans Supabase
    await supabase.from('habits').update({ completed_dates: newDates }).eq('id', habitId);
  },

  updateProfile: async (userId, username, avatarUrl) => {
    const now = new Date().toISOString();
    await supabase.from('profiles').update({ username, avatar_url: avatarUrl, last_username_change: now }).eq('id', userId);
    set({ username, avatarUrl, lastUsernameChange: now });
  },

  reset: () => set({ habits: [], username: 'Utilisateur Élan', avatarUrl: null })
}));
