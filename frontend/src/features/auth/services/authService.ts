import { User, SignInCredentials, SignUpCredentials, AuthError } from '../types';

class AuthService {
  private baseUrl = import.meta.env.VITE_API_URL || 'http://localhost:3000/api';

  async getCurrentUser(): Promise<User | null> {
    try {
      // This would integrate with Clerk or your auth provider
      // For now, return mock data or check localStorage
      const token = localStorage.getItem('auth_token');
      if (!token) return null;

      const response = await fetch(`${this.baseUrl}/auth/me`, {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
      });

      if (!response.ok) {
        if (response.status === 401) {
          localStorage.removeItem('auth_token');
          return null;
        }
        throw new Error('Failed to get current user');
      }

      return await response.json();
    } catch (error) {
      console.error('Get current user error:', error);
      return null;
    }
  }

  async signIn(credentials: SignInCredentials): Promise<User> {
    try {
      const response = await fetch(`${this.baseUrl}/auth/signin`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(credentials),
      });

      if (!response.ok) {
        const error = await response.json();
        throw new AuthError(error.code || 'SIGNIN_ERROR', error.message || 'Sign in failed');
      }

      const data = await response.json();
      
      // Store auth token
      if (data.token) {
        localStorage.setItem('auth_token', data.token);
      }

      return data.user;
    } catch (error) {
      if (error instanceof AuthError) {
        throw error;
      }
      throw new AuthError('NETWORK_ERROR', 'Network error during sign in');
    }
  }

  async signUp(credentials: SignUpCredentials): Promise<User> {
    try {
      const response = await fetch(`${this.baseUrl}/auth/signup`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(credentials),
      });

      if (!response.ok) {
        const error = await response.json();
        throw new AuthError(error.code || 'SIGNUP_ERROR', error.message || 'Sign up failed');
      }

      const data = await response.json();
      
      // Store auth token
      if (data.token) {
        localStorage.setItem('auth_token', data.token);
      }

      return data.user;
    } catch (error) {
      if (error instanceof AuthError) {
        throw error;
      }
      throw new AuthError('NETWORK_ERROR', 'Network error during sign up');
    }
  }

  async signOut(): Promise<void> {
    try {
      const token = localStorage.getItem('auth_token');
      
      if (token) {
        await fetch(`${this.baseUrl}/auth/signout`, {
          method: 'POST',
          headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json',
          },
        });
      }
    } catch (error) {
      console.error('Sign out error:', error);
    } finally {
      // Always clear local storage
      localStorage.removeItem('auth_token');
    }
  }

  async refreshToken(): Promise<string | null> {
    try {
      const token = localStorage.getItem('auth_token');
      if (!token) return null;

      const response = await fetch(`${this.baseUrl}/auth/refresh`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
      });

      if (!response.ok) {
        localStorage.removeItem('auth_token');
        return null;
      }

      const data = await response.json();
      if (data.token) {
        localStorage.setItem('auth_token', data.token);
        return data.token;
      }

      return null;
    } catch (error) {
      console.error('Token refresh error:', error);
      localStorage.removeItem('auth_token');
      return null;
    }
  }
}

export const authService = new AuthService();