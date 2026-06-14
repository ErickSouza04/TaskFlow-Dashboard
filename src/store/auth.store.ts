import { create } from 'zustand';
import { authService } from '@/services/auth.service';
import { setUnauthorizedHandler } from '@/services/api';
import { STORAGE_KEYS } from '@/utils/constants';
import type {
  LoginCredentials,
  RegisterCredentials,
  User,
} from '@/types';

interface AuthState {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  isInitializing: boolean;
  login: (credentials: LoginCredentials) => Promise<void>;
  register: (credentials: RegisterCredentials) => Promise<void>;
  logout: () => void;
  updateUser: (patch: Partial<User>) => void;
  hydrate: () => void;
}

function persistSession(token: string, user: User) {
  localStorage.setItem(STORAGE_KEYS.token, token);
  localStorage.setItem(STORAGE_KEYS.user, JSON.stringify(user));
}

function clearSession() {
  localStorage.removeItem(STORAGE_KEYS.token);
  localStorage.removeItem(STORAGE_KEYS.user);
}

export const useAuthStore = create<AuthState>((set, get) => ({
  user: null,
  token: null,
  isAuthenticated: false,
  isInitializing: true,

  hydrate: () => {
    try {
      const token = localStorage.getItem(STORAGE_KEYS.token);
      const rawUser = localStorage.getItem(STORAGE_KEYS.user);
      if (token && rawUser) {
        const user = JSON.parse(rawUser) as User;
        set({ token, user, isAuthenticated: true });
      }
    } catch {
      clearSession();
    } finally {
      set({ isInitializing: false });
    }
  },

  login: async (credentials) => {
    const { token, user } = await authService.login(credentials);
    persistSession(token, user);
    set({ token, user, isAuthenticated: true });
  },

  register: async (credentials) => {
    const { token, user } = await authService.register(credentials);
    persistSession(token, user);
    set({ token, user, isAuthenticated: true });
  },

  logout: () => {
    clearSession();
    set({ token: null, user: null, isAuthenticated: false });
  },

  updateUser: (patch) => {
    const current = get().user;
    if (!current) return;
    const next = { ...current, ...patch };
    localStorage.setItem(STORAGE_KEYS.user, JSON.stringify(next));
    set({ user: next });
  },
}));

// Wire the API's 401 handler to a clean logout (avoids circular imports).
setUnauthorizedHandler(() => {
  useAuthStore.getState().logout();
});
