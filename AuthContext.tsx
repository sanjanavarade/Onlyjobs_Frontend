
import React, { createContext, useContext, useState } from 'react';
import { User, UserRole } from '../types';

interface AuthContextType {
  user: User | null;
  login: (email: string, role: UserRole) => void;
  logout: () => void;
  connectWallet: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);

  const login = (email: string, role: UserRole) => {
    setUser({
      id: Math.random().toString(36).substr(2, 9),
      name: email.split('@')[0],
      email,
      role,
      isWalletConnected: false,
      isVerified: role === UserRole.REFERRER,
      company: role === UserRole.REFERRER ? 'Google' : undefined
    });
  };

  const logout = () => setUser(null);

  const connectWallet = () => {
    if (user) {
      setUser({
        ...user,
        isWalletConnected: true,
        walletAddress: '0x71C7...f976'
      });
    }
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, connectWallet }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within AuthProvider');
  return context;
};
