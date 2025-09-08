import React, { createContext, useContext, useEffect, useState } from 'react';
import { User, Organization } from '../types';
import { authService } from '../services/authService';

interface AuthContextType {
  user: User | null;
  organization: Organization | null;
  loading: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (userData: RegisterData) => Promise<void>;
  logout: () => Promise<void>;
  updateUser: (userData: Partial<User>) => Promise<void>;
  resetPassword: (email: string) => Promise<void>;
}

interface RegisterData {
  email: string;
  password: string;
  firstName: string;
  lastName: string;
  organizationName?: string;
  domain?: string;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [organization, setOrganization] = useState<Organization | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    checkAuthStatus();
  }, []);

  const checkAuthStatus = async () => {
    try {
      const token = localStorage.getItem('auth_token');
      if (token) {
        const userData = await authService.verifyToken(token);
        setUser(userData.user);
        setOrganization(userData.organization);
      }
    } catch (error) {
      localStorage.removeItem('auth_token');
    } finally {
      setLoading(false);
    }
  };

  const login = async (email: string, password: string) => {
    const response = await authService.login(email, password);
    localStorage.setItem('auth_token', response.token);
    setUser(response.user);
    setOrganization(response.organization);
  };

  const register = async (userData: RegisterData) => {
    const response = await authService.register(userData);
    localStorage.setItem('auth_token', response.token);
    setUser(response.user);
    setOrganization(response.organization);
  };

  const logout = async () => {
    await authService.logout();
    localStorage.removeItem('auth_token');
    setUser(null);
    setOrganization(null);
  };

  const updateUser = async (userData: Partial<User>) => {
    const updatedUser = await authService.updateUser(userData);
    setUser(updatedUser);
  };

  const resetPassword = async (email: string) => {
    await authService.resetPassword(email);
  };

  return (
    <AuthContext.Provider value={{
      user,
      organization,
      loading,
      login,
      register,
      logout,
      updateUser,
      resetPassword
    }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
};