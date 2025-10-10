import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { User, AuthStatus } from '../features/auth/types';

interface AuthStore {
  user: User | null;
  status: AuthStatus;
  isLoading: boolean;
  error: string | null;
  
  // Actions
  setUser: (user: User | null) => void;
  setStatus: (status: AuthStatus) => void;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
  clearAuth: () => void;
}

export const useAuthStore = create<AuthStore>()(
  persist(
    (set) => ({
      user: null,
      status: 'loading',
      isLoading: true,
      error: null,

      setUser: (user) => set({ user }),
      setStatus: (status) => set({ status }),
      setLoading: (isLoading) => set({ isLoading }),
      setError: (error) => set({ error }),
      clearAuth: () => set({ 
        user: null, 
        status: 'unauthenticated', 
        isLoading: false, 
        error: null 
      }),
    }),
    {
      name: 'auth-storage',
      partialize: (state) => ({ 
        user: state.user,
        status: state.status,
      }),
    }
  )
);