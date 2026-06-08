
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import { Sun, Moon, Briefcase, User, LogOut, Menu, X, Wallet, ShieldCheck } from 'lucide-react';
import { UserRole } from '../types';

const Navbar: React.FC = () => {
  const { user, logout, connectWallet } = useAuth();
  const { isDarkMode, toggleTheme } = useTheme();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const getDashboardLink = () => {
    if (!user) return '/';
    switch (user.role) {
      case UserRole.JOB_SEEKER: return '/dashboard/seeker';
      case UserRole.REFERRER: return '/dashboard/referrer';
      case UserRole.ADMIN: return '/dashboard/admin';
      default: return '/';
    }
  };

  return (
    <nav className="sticky top-0 z-50 glass border-b border-gray-200 dark:border-slate-800 px-4 md:px-8 py-3">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <Link to="/" className="flex items-center gap-2 group">
          <div className="bg-brand-600 p-2 rounded-lg text-white group-hover:bg-brand-500 transition-colors">
            <Briefcase size={24} />
          </div>
          <span className="font-bold text-xl tracking-tight dark:text-white">ONLY JOBS</span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-6">
          <Link to="/jobs" className="text-gray-600 dark:text-gray-300 hover:text-brand-600 transition-colors font-medium">Find Jobs</Link>
          
          <button onClick={toggleTheme} className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-slate-800 text-gray-600 dark:text-gray-400">
            {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
          </button>

          {user ? (
            <div className="flex items-center gap-4">
              {user.isWalletConnected ? (
                <div className="flex items-center gap-2 px-3 py-1.5 bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-full text-green-700 dark:text-green-400 text-xs font-medium">
                  <ShieldCheck size={14} />
                  <span>Verified Identity</span>
                </div>
              ) : (
                <button 
                  onClick={connectWallet}
                  className="flex items-center gap-2 px-3 py-1.5 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-full text-gray-700 dark:text-gray-300 text-xs font-medium transition-all"
                >
                  <Wallet size={14} />
                  <span>Connect Wallet</span>
                </button>
              )}
              
              <Link to={getDashboardLink()} className="flex items-center gap-2 text-gray-700 dark:text-gray-300 hover:text-brand-600 font-medium transition-colors">
                <User size={20} />
                <span>Dashboard</span>
              </Link>
              <button onClick={handleLogout} className="flex items-center gap-2 text-red-500 hover:text-red-600 font-medium transition-colors">
                <LogOut size={20} />
              </button>
            </div>
          ) : (
            <Link to="/login" className="px-6 py-2 bg-brand-600 hover:bg-brand-700 text-white font-semibold rounded-lg transition-all shadow-lg shadow-brand-500/20">
              Sign In
            </Link>
          )}
        </div>

        {/* Mobile menu toggle */}
        <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="md:hidden text-gray-600 dark:text-gray-400">
          {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden mt-4 pb-4 space-y-4 border-t border-gray-100 dark:border-slate-800 pt-4 animate-in fade-in slide-in-from-top-2">
          <Link to="/jobs" className="block text-gray-600 dark:text-gray-300 font-medium" onClick={() => setIsMenuOpen(false)}>Find Jobs</Link>
          {user ? (
            <>
              <Link to={getDashboardLink()} className="block text-gray-600 dark:text-gray-300 font-medium" onClick={() => setIsMenuOpen(false)}>Dashboard</Link>
              <button onClick={handleLogout} className="block text-red-500 font-medium">Sign Out</button>
            </>
          ) : (
            <Link to="/login" className="block text-brand-600 font-bold" onClick={() => setIsMenuOpen(false)}>Login</Link>
          )}
          <button onClick={toggleTheme} className="flex items-center gap-2 text-gray-600 dark:text-gray-300">
            {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
            <span>{isDarkMode ? 'Light Mode' : 'Dark Mode'}</span>
          </button>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
