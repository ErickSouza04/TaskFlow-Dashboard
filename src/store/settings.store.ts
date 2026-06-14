import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { DEFAULT_WEEKLY_GOAL, STORAGE_KEYS } from '@/utils/constants';

interface SettingsState {
  weeklyGoal: number;
  notifications: boolean;
  setWeeklyGoal: (value: number) => void;
  setNotifications: (value: boolean) => void;
}

export const useSettingsStore = create<SettingsState>()(
  persist(
    (set) => ({
      weeklyGoal: DEFAULT_WEEKLY_GOAL,
      notifications: true,
      setWeeklyGoal: (value) =>
        set({ weeklyGoal: Math.max(1, Math.min(100, Math.round(value))) }),
      setNotifications: (value) => set({ notifications: value }),
    }),
    { name: STORAGE_KEYS.weeklyGoal },
  ),
);
