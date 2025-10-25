import { create } from 'zustand';
import { UserPreferences } from '@/types/user';

interface UserStore {
  preferences: UserPreferences | null;
  setPreferences: (preferences: UserPreferences) => void;
  updateCrops: (crops: string[]) => void;
  updateProvince: (province: string) => void;
  updateAlertPreference: (alertType: string, enabled: boolean) => void;
}

export const useUserStore = create<UserStore>((set) => ({
  preferences: null,
  setPreferences: (preferences) => set({ preferences }),
  updateCrops: (crops) =>
    set((state) => ({
      preferences: state.preferences ? { ...state.preferences, crops } : null,
    })),
  updateProvince: (province) =>
    set((state) => ({
      preferences: state.preferences ? { ...state.preferences, province } : null,
    })),
  updateAlertPreference: (alertType, enabled) =>
    set((state) => ({
      preferences: state.preferences
        ? {
            ...state.preferences,
            alertPreferences: {
              ...state.preferences.alertPreferences,
              [alertType]: enabled,
            },
          }
        : null,
    })),
}));