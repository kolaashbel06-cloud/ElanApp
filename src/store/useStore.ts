import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';

export interface Habit {
  id: string;
  title: string;
  completedDates: string[];
}

interface AppState {
  habits: Habit[];
  username: string;
  avatarUrl: string | null;
  lastUsernameChange: number | null;
  addHabit: (title: string) => void;
  toggleHabit: (id: string, date: string) => void;
  updateProfile: (username: string, avatarUrl: string | null) => void;
}

export const useStore = create<AppState>()(
  persist(
    (set) => ({
      habits: [
        { id: '1', title: 'Boire 2L d\'eau', completedDates: [] },
        { id: '2', title: 'Routine Skincare', completedDates: [] },
        { id: '3', title: '10 min de lecture', completedDates: [] },
      ],
      username: 'Utilisateur Élan',
      avatarUrl: null,
      lastUsernameChange: null,
      addHabit: (title) => set((state) => ({
        habits: [...state.habits, { id: Date.now().toString(), title, completedDates: [] }]
      })),
      toggleHabit: (id, date) => set((state) => ({
        habits: state.habits.map(h => {
          if (h.id === id) {
            const isCompleted = h.completedDates.includes(date);
            return {
              ...h,
              completedDates: isCompleted 
                ? h.completedDates.filter(d => d !== date)
                : [...h.completedDates, date]
            };
          }
          return h;
        })
      })),
      updateProfile: (username, avatarUrl) => set({ 
        username, 
        avatarUrl, 
        lastUsernameChange: Date.now() 
      }),
    }),
    {
      name: 'elan-storage',
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);
