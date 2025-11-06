import { create } from 'zustand';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { apiService } from '../services';
import { User } from '../types';

interface AuthState {
  user: User | null;
  accessToken: string | null;
  loading: boolean;
  isAuthenticated: boolean;
  
  // Actions
  login: (email: string, password: string) => Promise<void>;
  register: (email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
  checkAuthStatus: () => Promise<void>;
  setLoading: (loading: boolean) => void;
}

export const useAuthStore = create<AuthState>((set, get) => ({
  user: null,
  accessToken: null,
  loading: true,
  isAuthenticated: false,

  login: async (email: string, password: string) => {
    try {
      set({ loading: true });
      const response = await apiService.login(email, password);
      
      set({
        user: (response as any).user,
        accessToken: (response as any).accessToken,
        isAuthenticated: true,
        loading: false,
      });
    } catch (error) {
      set({ loading: false });
      throw error;
    }
  },

  register: async (email: string, password: string) => {
    try {
      set({ loading: true });
      const response = await apiService.register(email, password);
      
      set({
        user: (response as any).user,
        accessToken: (response as any).accessToken,
        isAuthenticated: true,
        loading: false,
      });
    } catch (error) {
      set({ loading: false });
      throw error;
    }
  },

  logout: async () => {
    try {
      await apiService.logout();
    } finally {
      set({
        user: null,
        accessToken: null,
        isAuthenticated: false,
        loading: false,
      });
    }
  },

  checkAuthStatus: async () => {
    try {
      const token = await AsyncStorage.getItem('accessToken');
      if (token) {
        set({
          accessToken: token,
          isAuthenticated: true,
          loading: false,
        });
        // You might want to validate the token here by making a request
      } else {
        set({ loading: false });
      }
    } catch (error) {
      set({ loading: false });
    }
  },

  setLoading: (loading: boolean) => set({ loading }),
}));