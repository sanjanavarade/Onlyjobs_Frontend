
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { UserRole } from '../types';
import { User, Briefcase, ShieldCheck, Mail, Lock, ArrowRight } from 'lucide-react';

const LoginPage: React.FC = () => {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [role, setRole] = useState<UserRole>(UserRole.JOB_SEEKER);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      login(email || 'demo@example.com', role);
      setLoading(false);
      navigate(role === UserRole.JOB_SEEKER ? '/dashboard/seeker' : role === UserRole.REFERRER ? '/dashboard/referrer' : '/dashboard/admin');
    }, 1000);
  };

  const roles = [
    { type: UserRole.JOB_SEEKER, icon: <User />, title: "Job Seeker", desc: "I want a referral" },
    { type: UserRole.REFERRER, icon: <Briefcase />, title: "Referrer", desc: "I'm a verified employee" },
    { type: UserRole.ADMIN, icon: <ShieldCheck />, title: "Administrator", desc: "System management" }
  ];

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md">
        <div className="text-center mb-10">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white">Welcome Back</h2>
          <p className="text-gray-600 dark:text-gray-400 mt-2">Join the referral revolution today</p>
        </div>

        <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-xl shadow-slate-200 dark:shadow-none border border-gray-100 dark:border-slate-800 p-8">
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Role Selection */}
            <div className="grid grid-cols-3 gap-3">
              {roles.map((r) => (
                <button
                  key={r.type}
                  type="button"
                  onClick={() => setRole(r.type)}
                  className={`flex flex-col items-center justify-center p-3 rounded-xl border-2 transition-all ${
                    role === r.type 
                      ? "border-brand-600 bg-brand-50 dark:bg-brand-900/20 text-brand-600" 
                      : "border-gray-100 dark:border-slate-800 bg-transparent text-gray-400"
                  }`}
                >
                  <span className="mb-1">{r.icon}</span>
                  <span className="text-[10px] font-bold uppercase tracking-wider">{r.title}</span>
                </button>
              ))}
            </div>

            <div className="space-y-4">
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                <input
                  type="email"
                  placeholder="Work email or personal"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 dark:border-slate-700 dark:bg-slate-800 dark:text-white focus:ring-2 focus:ring-brand-500 transition-all outline-none"
                  required
                />
              </div>

              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                <input
                  type="password"
                  placeholder="Password"
                  defaultValue="••••••••"
                  className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 dark:border-slate-700 dark:bg-slate-800 dark:text-white focus:ring-2 focus:ring-brand-500 transition-all outline-none"
                  required
                />
              </div>
            </div>

            <div className="flex items-center justify-between text-sm">
              <label className="flex items-center gap-2 cursor-pointer dark:text-gray-400">
                <input type="checkbox" className="rounded text-brand-600 focus:ring-brand-500" />
                <span>Remember me</span>
              </label>
              <button type="button" className="text-brand-600 font-semibold hover:underline">Forgot Password?</button>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-4 bg-brand-600 hover:bg-brand-700 disabled:opacity-50 text-white font-bold rounded-xl transition-all shadow-lg shadow-brand-600/30 flex items-center justify-center gap-2"
            >
              {loading ? (
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
              ) : (
                <>
                  <span>Sign In</span>
                  <ArrowRight size={18} />
                </>
              )}
            </button>
          </form>

          <div className="mt-8 pt-6 border-t border-gray-100 dark:border-slate-800 text-center">
            <p className="text-gray-600 dark:text-gray-400 text-sm">
              Don't have an account? <button className="text-brand-600 font-bold">Join now</button>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
