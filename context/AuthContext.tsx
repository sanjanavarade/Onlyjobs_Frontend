import React, { createContext, useContext, useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { User, UserRole } from '../types';
import { api, setTokenGetter } from '../services/api';

const roleMap: Record<string, UserRole> = {
  job_seeker: UserRole.JOB_SEEKER,
  recruiter:  UserRole.REFERRER,
};

interface AuthContextType {
  user: User | null;
  loading: boolean;
  initializing: boolean;
  login: (email: string, password: string, role: UserRole) => Promise<void>;
  register: (email: string, password: string, name: string, role: UserRole) => Promise<void>;
  logout: () => void;
  connectWallet: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser]             = useState<User | null>(null);
  const [loading, setLoading]       = useState(false);
  const [initializing, setInitializing] = useState(true);
  const tokenRef                    = useRef<string | null>(null);
  const navigate                    = useNavigate();

  const toUser = (u: any): User => ({
    id: u.user_id,
    name: u.name,
    email: u.email,
    role: roleMap[u.role] ?? UserRole.JOB_SEEKER,
    isWalletConnected: false,
    isVerified: u.role === 'recruiter',
  });

  // On mount: register the token getter, then ask the backend who we are.
  // The httpOnly auth cookie (set on login) is sent automatically, so a page
  // reload restores the session instead of bouncing to /login.
  useEffect(() => {
    setTokenGetter(async () => tokenRef.current);
    api.get<{ user: any }>('/api/auth/me')
      .then((data) => setUser(toUser(data.user)))
      .catch(() => setUser(null))
      .finally(() => setInitializing(false));
    return () => setTokenGetter(null);
  }, []);

  const applyAuth = (token: string, u: any) => {
    tokenRef.current = token;
    setUser(toUser(u));
  };

  const login = async (email: string, password: string, _role: UserRole) => {
    setLoading(true);
    try {
      const { token, user: u } = await api.post<any>('/api/auth/login', { email, password });
      applyAuth(token, u);
      navigate(u.role === 'job_seeker' ? '/dashboard/seeker' : '/dashboard/referrer');
    } finally {
      setLoading(false);
    }
  };

  const register = async (email: string, password: string, name: string, role: UserRole) => {
    const backendRole = role === UserRole.JOB_SEEKER ? 'job_seeker' : 'recruiter';
    setLoading(true);
    try {
      const { token, user: u } = await api.post<any>('/api/auth/register', { email, password, name, role: backendRole });
      applyAuth(token, u);
      navigate(u.role === 'job_seeker' ? '/dashboard/seeker' : '/dashboard/referrer');
    } finally {
      setLoading(false);
    }
  };

  const logout = () => {
    api.post('/api/auth/logout', {}).catch(() => {}); // clear the httpOnly cookie server-side
    tokenRef.current = null;
    setUser(null);
    navigate('/login');
  };

  const connectWallet = () => {
    if (user) setUser({ ...user, isWalletConnected: true, walletAddress: '0x71C7...f976' });
  };

  return (
    <AuthContext.Provider value={{ user, loading, initializing, login, register, logout, connectWallet }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
};
