'use client';

import { createContext, useContext, ReactNode, useState } from 'react';

export type Role = 'FIELD' | 'ADMIN' | 'NGO' | 'AUDITOR';

interface User {
  id: string;
  name: string;
  role: Role;
}

interface AuthContextType {
  currentUser: User | null;
  login: (role: Role) => void;
  logout: () => void;
  setRole: (role: Role) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

interface AuthProviderProps {
  children: ReactNode;
}

export const AuthProvider = ({ children }: AuthProviderProps) => {
  const [currentUser, setCurrentUser] = useState<User | null>({
    id: '1',
    name: 'Test User',
    role: 'ADMIN', // Default role for testing
  });

  const login = (role: Role) => {
    setCurrentUser({
      id: '1',
      name: 'Test User',
      role,
    });
    console.log('Logged in as', role);
  };

  const logout = () => {
    setCurrentUser(null);
    console.log('Logged out');
  };

  const setRole = (role: Role) => {
    if (currentUser) {
      setCurrentUser({ ...currentUser, role });
    }
  };

  return (
    <AuthContext.Provider value={{ currentUser, login, logout, setRole }}>
      {children}
    </AuthContext.Provider>
  );
};