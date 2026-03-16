import AsyncStorage from '@react-native-async-storage/async-storage';
import { create } from 'zustand';

import { STORAGE_KEYS } from '../../../constants/storage';
import { setAuthToken } from '../../../services/api';
import type { AuthUser } from '../types';

type AuthStatus = 'idle' | 'loading' | 'error';

type AuthState = {
  token: string | null;
  user: AuthUser | null;
  status: AuthStatus;
  error: string | null;
  bootstrapped: boolean;
  setAuth: (token: string, user: AuthUser) => void;
  clearAuth: () => void;
  hydrate: () => Promise<void>;
  setStatus: (status: AuthStatus) => void;
  setError: (message: string | null) => void;
};

export const useAuthStore = create<AuthState>((set) => ({
  token: null,
  user: null,
  status: 'idle',
  error: null,
  bootstrapped: false,
  setAuth: (token, user) => {
    setAuthToken(token);
    set({ token, user, status: 'idle', error: null });
    AsyncStorage.setItem(STORAGE_KEYS.auth, JSON.stringify({ token, user }));
  },
  clearAuth: () => {
    setAuthToken(null);
    set({ token: null, user: null, status: 'idle', error: null });
    AsyncStorage.removeItem(STORAGE_KEYS.auth);
  },
  hydrate: async () => {
    try {
      const raw = await AsyncStorage.getItem(STORAGE_KEYS.auth);
      if (!raw) {
        set({ bootstrapped: true });
        return;
      }

      const data = JSON.parse(raw) as { token?: string; user?: AuthUser } | null;
      if (!data?.token || !data.user) {
        await AsyncStorage.removeItem(STORAGE_KEYS.auth);
        set({ token: null, user: null, bootstrapped: true });
        return;
      }

      setAuthToken(data.token);
      set({ token: data.token, user: data.user, bootstrapped: true });
    } catch (error) {
      console.error(error);
      set({ token: null, user: null, bootstrapped: true });
    }
  },
  setStatus: (status) => set({ status }),
  setError: (message) => set({ error: message }),
}));
