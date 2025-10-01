'use client';

import React, { createContext, useContext, ReactNode } from 'react';
import { useAuth, User, AuthTokens, LoginCredentials, RegisterCredentials, UpdateProfileData, ChangePasswordData } from '@/hooks/use-auth';

interface AuthContextType {
  user: User | null;
  tokens: AuthTokens | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  error: string | null;
  login: (credentials: LoginCredentials) => Promise<{ success: boolean; user?: User; error?: string }>;
  register: (credentials: RegisterCredentials) => Promise<{ success: boolean; user?: User; error?: string }>;
  logout: () => Promise<void>;
  updateProfile: (data: UpdateProfileData) => Promise<{ success: boolean; user?: User; error?: string }>;
  changePassword: (data: ChangePasswordData) => Promise<{ success: boolean; error?: string }>;
  refreshTokens: () => Promise<{ success: boolean; tokens?: AuthTokens; error?: string }>;
  clearError: () => void;
  forceResetAuth: () => void;
  resetLogoutFlag: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

interface AuthProviderProps {
  children: ReactNode;
}

export function AuthProvider({ children }: AuthProviderProps) {
  const auth = useAuth();

  // Debug logging to track state changes
  console.log('🔐 AuthProvider - Current auth state:', {
    isAuthenticated: auth.isAuthenticated,
    isLoading: auth.isLoading,
    user: auth.user ? { id: auth.user.id, email: auth.user.email } : null
  });

  return (
    <AuthContext.Provider value={auth}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuthContext() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuthContext must be used within an AuthProvider');
  }
  return context;
}
