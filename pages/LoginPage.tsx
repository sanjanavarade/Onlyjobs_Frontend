import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { UserRole } from '../types';
import { User, Briefcase, Mail, Lock, ArrowRight, UserPlus, Eye, EyeOff } from 'lucide-react';

const LoginPage: React.FC = () => {
  const { login, register, loading } = useAuth();
  const [mode, setMode]         = useState<'signin' | 'register'>('signin');
  const [email, setEmail]       = useState('');
  const [password, setPassword] = useState('');
  const [name, setName]         = useState('');
  const [role, setRole]         = useState<UserRole>(UserRole.JOB_SEEKER);
  const [error, setError]       = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const roles = [
    { type: UserRole.JOB_SEEKER, icon: <User size={18} />,     title: 'Job Seeker' },
    { type: UserRole.REFERRER,   icon: <Briefcase size={18} />, title: 'Referrer' },
  ];

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError('');
    try {
      if (mode === 'signin') {
        await login(email, password, role);
      } else {
        await register(email, password, name, role);
      }
    } catch (err: any) {
      setError(err?.message ?? 'Something went wrong. Please try again.');
    }
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md">
        <div className="text-center mb-10">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white">
            {mode === 'signin' ? 'Welcome Back' : 'Create Account'}
          </h2>
          <p className="text-gray-600 dark:text-gray-400 mt-2">
            {mode === 'signin' ? 'Sign in to your account' : 'Join the referral revolution'}
          </p>
        </div>

        <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-xl shadow-slate-200 dark:shadow-none border border-gray-100 dark:border-slate-800 p-8">
          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Role selector */}
            <div className="grid grid-cols-2 gap-3">
              {roles.map((r) => (
                <button key={r.type} type="button" onClick={() => setRole(r.type)}
                  className={`flex flex-col items-center justify-center p-3 rounded-xl border-2 transition-all ${
                    role === r.type
                      ? 'border-brand-600 bg-brand-50 dark:bg-brand-900/20 text-brand-600'
                      : 'border-gray-100 dark:border-slate-800 bg-transparent text-gray-400'
                  }`}>
                  {r.icon}
                  <span className="text-[10px] font-bold uppercase tracking-wider mt-1">{r.title}</span>
                </button>
              ))}
            </div>

            {/* Name field (register only) */}
            {mode === 'register' && (
              <div className="relative">
                <UserPlus className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                <input type="text" placeholder="Full name" value={name}
                  onChange={(e) => setName(e.target.value)} required
                  className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 dark:border-slate-700 dark:bg-slate-800 dark:text-white focus:ring-2 focus:ring-brand-500 outline-none" />
              </div>
            )}

            <div className="relative">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
              <input type="email" placeholder="Email address" value={email}
                onChange={(e) => setEmail(e.target.value)} required
                className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 dark:border-slate-700 dark:bg-slate-800 dark:text-white focus:ring-2 focus:ring-brand-500 outline-none" />
            </div>

            <div className="relative">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
              <input type={showPassword ? 'text' : 'password'} placeholder="Password (min 8 characters)" value={password}
                onChange={(e) => setPassword(e.target.value)} required minLength={8}
                className="w-full pl-10 pr-11 py-3 rounded-xl border border-gray-200 dark:border-slate-700 dark:bg-slate-800 dark:text-white focus:ring-2 focus:ring-brand-500 outline-none" />
              <button type="button" onClick={() => setShowPassword((v) => !v)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-brand-600 transition-colors"
                aria-label={showPassword ? 'Hide password' : 'Show password'}>
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>

            {error && <p className="text-red-500 text-sm text-center">{error}</p>}

            <button type="submit" disabled={loading}
              className="w-full py-4 bg-brand-600 hover:bg-brand-700 disabled:opacity-50 text-white font-bold rounded-xl transition-all shadow-lg shadow-brand-600/30 flex items-center justify-center gap-2">
              {loading
                ? <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                : <><span>{mode === 'signin' ? 'Sign In' : 'Create Account'}</span><ArrowRight size={18} /></>}
            </button>
          </form>

          <div className="mt-6 pt-5 border-t border-gray-100 dark:border-slate-800 text-center">
            <p className="text-gray-600 dark:text-gray-400 text-sm">
              {mode === 'signin' ? "Don't have an account? " : 'Already have an account? '}
              <button
                className="text-brand-600 font-bold"
                onClick={() => { setError(''); setMode(mode === 'signin' ? 'register' : 'signin'); }}>
                {mode === 'signin' ? 'Register' : 'Sign in'}
              </button>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
