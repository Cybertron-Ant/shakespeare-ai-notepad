import { useState, useEffect } from 'react';
import { AuthState, User, AuthStatus } from '../types';
import { authService } from '../services/authService';

export const useAuth = () => {
  const [authState, setAuthState] = useState<AuthState>({
    user: null,
    isLoading: true,
    isSignedIn: false,
  });

  const [status, setStatus] = useState<AuthStatus>('loading');

  useEffect(() => {
    const initializeAuth = async () => {
      try {
        const user = await authService.getCurrentUser();
        setAuthState({
          user,
          isLoading: false,
          isSignedIn: !!user,
        });
        setStatus(user ? 'authenticated' : 'unauthenticated');
      } catch (error) {
        console.error('Auth initialization error:', error);
        setAuthState({
          user: null,
          isLoading: false,
          isSignedIn: false,
        });
        setStatus('unauthenticated');
      }
    };

    initializeAuth();
  }, []);

  const signIn = async (email: string, password: string) => {
    setAuthState(prev => ({ ...prev, isLoading: true }));
    try {
      const user = await authService.signIn({ email, password });
      setAuthState({
        user,
        isLoading: false,
        isSignedIn: true,
      });
      setStatus('authenticated');
      return user;
    } catch (error) {
      setAuthState({
        user: null,
        isLoading: false,
        isSignedIn: false,
      });
      setStatus('unauthenticated');
      throw error;
    }
  };

  const signUp = async (email: string, password: string, firstName?: string, lastName?: string) => {
    setAuthState(prev => ({ ...prev, isLoading: true }));
    try {
      const user = await authService.signUp({ email, password, firstName, lastName });
      setAuthState({
        user,
        isLoading: false,
        isSignedIn: true,
      });
      setStatus('authenticated');
      return user;
    } catch (error) {
      setAuthState({
        user: null,
        isLoading: false,
        isSignedIn: false,
      });
      setStatus('unauthenticated');
      throw error;
    }
  };

  const signOut = async () => {
    setAuthState(prev => ({ ...prev, isLoading: true }));
    try {
      await authService.signOut();
      setAuthState({
        user: null,
        isLoading: false,
        isSignedIn: false,
      });
      setStatus('unauthenticated');
    } catch (error) {
      console.error('Sign out error:', error);
      // Even if sign out fails, clear local state
      setAuthState({
        user: null,
        isLoading: false,
        isSignedIn: false,
      });
      setStatus('unauthenticated');
    }
  };

  return {
    ...authState,
    status,
    signIn,
    signUp,
    signOut,
  };
};