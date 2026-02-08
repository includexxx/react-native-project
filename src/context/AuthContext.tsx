import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import type { AuthContextType, User } from '../types/auth';

const AUTH_STORAGE_KEY = '@auth_user';

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// In-memory store for demo (no backend). In production, replace with API calls.
const usersStore: Array<{ user: User; password: string }> = [];

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  const loadStoredUser = useCallback(async () => {
    try {
      const stored = await AsyncStorage.getItem(AUTH_STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored) as User;
        setUser(parsed);
      }
    } catch {
      // ignore
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    loadStoredUser();
  }, [loadStoredUser]);

  const persistUser = useCallback(async (userData: User | null) => {
    if (userData) {
      await AsyncStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(userData));
    } else {
      await AsyncStorage.removeItem(AUTH_STORAGE_KEY);
    }
  }, []);

  const login = useCallback(
    async (email: string, password: string): Promise<{ success: boolean; error?: string }> => {
      const normalizedEmail = email.trim().toLowerCase();
      const found = usersStore.find(
        (u) => u.user.email.toLowerCase() === normalizedEmail && u.password === password
      );
      if (!found) {
        return { success: false, error: 'Invalid email or password.' };
      }
      setUser(found.user);
      await persistUser(found.user);
      return { success: true };
    },
    [persistUser]
  );

  const signup = useCallback(
    async (
      name: string,
      email: string,
      password: string
    ): Promise<{ success: boolean; error?: string }> => {
      const normalizedEmail = email.trim().toLowerCase();
      const exists = usersStore.some((u) => u.user.email.toLowerCase() === normalizedEmail);
      if (exists) {
        return { success: false, error: 'An account with this email already exists.' };
      }
      const newUser: User = {
        id: Date.now().toString(),
        name: name.trim(),
        email: normalizedEmail,
      };
      usersStore.push({ user: newUser, password });
      setUser(newUser);
      await persistUser(newUser);
      return { success: true };
    },
    [persistUser]
  );

  const logout = useCallback(async () => {
    setUser(null);
    await persistUser(null);
  }, [persistUser]);

  const value: AuthContextType = {
    user,
    isLoading,
    login,
    signup,
    logout,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthContextType {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
