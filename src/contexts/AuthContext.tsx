import React, { createContext, useState, useEffect, ReactNode } from 'react';
import type { User, LoginCredentials } from '../core/types';
import { authService } from '../services/api';
import { storage } from '../core/utils';
import { LOCAL_STORAGE_KEYS } from '../core/constants';

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (credentials: LoginCredentials) => Promise<{ success: boolean; message?: string }>;
  logout: () => Promise<void>;
  updateUser: (user: User) => void;
}

export const AuthContext = createContext<AuthContextType | undefined>(undefined);

interface AuthProviderProps {
  children: ReactNode;
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    checkAuth();
  }, []);

  const checkAuth = async () => {
    try {
      const token = storage.get<string>(LOCAL_STORAGE_KEYS.ACCESS_TOKEN);
      const savedUser = storage.get<User>(LOCAL_STORAGE_KEYS.USER);

      if (token && savedUser) {
        setUser(savedUser);
      }
    } catch (error) {
      console.error('Error checking authentication:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const login = async (credentials: LoginCredentials) => {
    try {
      const response = await authService.login(credentials);

      if (response.success && response.data) {
        const { user, accessToken, refreshToken } = response.data;

        storage.set(LOCAL_STORAGE_KEYS.ACCESS_TOKEN, accessToken);
        storage.set(LOCAL_STORAGE_KEYS.REFRESH_TOKEN, refreshToken);
        storage.set(LOCAL_STORAGE_KEYS.USER, user);

        setUser(user);

        return { success: true };
      } else {
        return { success: false, message: response.message };
      }
    } catch (error: any) {
      return { success: false, message: error.message || 'Login failed' };
    }
  };

  const logout = async () => {
    try {
      await authService.logout();
    } catch (error) {
      console.error('Logout error:', error);
    } finally {
      storage.remove(LOCAL_STORAGE_KEYS.ACCESS_TOKEN);
      storage.remove(LOCAL_STORAGE_KEYS.REFRESH_TOKEN);
      storage.remove(LOCAL_STORAGE_KEYS.USER);
      setUser(null);
    }
  };

  const updateUser = (updatedUser: User) => {
    setUser(updatedUser);
    storage.set(LOCAL_STORAGE_KEYS.USER, updatedUser);
  };

  const value: AuthContextType = {
    user,
    isAuthenticated: !!user,
    isLoading,
    login,
    logout,
    updateUser,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
