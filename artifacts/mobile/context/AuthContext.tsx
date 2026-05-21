import AsyncStorage from '@react-native-async-storage/async-storage';
import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';

export interface AppUser {
  id: string;
  username: string;
  displayName: string;
  avatarUrl: string | null;
  trustScore: number;
  isOnboarded: boolean;
  selectedApps: string[];
  league: 'stone' | 'bronze' | 'silver' | 'gold' | 'diamond';
  totalEarnedCents: number;
  challengesWon: number;
  longestStreak: number;
  memberSince: string;
}

interface AuthContextType {
  user: AppUser | null;
  isLoading: boolean;
  signIn: (email: string, password: string) => Promise<void>;
  signUp: (email: string, password: string) => Promise<void>;
  signOut: () => Promise<void>;
  completeOnboarding: (data: Partial<AppUser>) => Promise<void>;
  updateUser: (data: Partial<AppUser>) => Promise<void>;
}

const AuthContext = createContext<AuthContextType | null>(null);

const STORAGE_KEY = '@quitscroll_user';

const DEFAULT_USER: AppUser = {
  id: Date.now().toString(),
  username: '',
  displayName: '',
  avatarUrl: null,
  trustScore: 100,
  isOnboarded: false,
  selectedApps: [],
  league: 'stone',
  totalEarnedCents: 0,
  challengesWon: 0,
  longestStreak: 0,
  memberSince: new Date().toISOString(),
};

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<AppUser | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    (async () => {
      try {
        const stored = await AsyncStorage.getItem(STORAGE_KEY);
        if (stored) setUser(JSON.parse(stored));
      } catch {
      } finally {
        setIsLoading(false);
      }
    })();
  }, []);

  const persist = useCallback(async (u: AppUser | null) => {
    if (u) await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(u));
    else await AsyncStorage.removeItem(STORAGE_KEY);
  }, []);

  const signIn = useCallback(async (_email: string, _password: string) => {
    const stored = await AsyncStorage.getItem(STORAGE_KEY);
    if (stored) {
      const u = JSON.parse(stored) as AppUser;
      setUser(u);
      return;
    }
    const u = { ...DEFAULT_USER, id: Date.now().toString(), memberSince: new Date().toISOString() };
    setUser(u);
    await persist(u);
  }, [persist]);

  const signUp = useCallback(async (_email: string, _password: string) => {
    const u = { ...DEFAULT_USER, id: Date.now().toString(), memberSince: new Date().toISOString() };
    setUser(u);
    await persist(u);
  }, [persist]);

  const signOut = useCallback(async () => {
    setUser(null);
    await AsyncStorage.removeItem(STORAGE_KEY);
  }, []);

  const completeOnboarding = useCallback(async (data: Partial<AppUser>) => {
    setUser((prev) => {
      if (!prev) return prev;
      const updated = { ...prev, ...data, isOnboarded: true };
      persist(updated);
      return updated;
    });
  }, [persist]);

  const updateUser = useCallback(async (data: Partial<AppUser>) => {
    setUser((prev) => {
      if (!prev) return prev;
      const updated = { ...prev, ...data };
      persist(updated);
      return updated;
    });
  }, [persist]);

  return (
    <AuthContext.Provider value={{ user, isLoading, signIn, signUp, signOut, completeOnboarding, updateUser }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider');
  return ctx;
}
