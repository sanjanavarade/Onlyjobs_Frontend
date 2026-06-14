
import React, { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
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
      default: return '/';
    }
  };

  const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    `transition-colors font-medium text-[15px] ${
      isActive
        ? 'text-brand-600 dark:text-brand-400 font-semibold underline underline-offset-8 decoration-2 decoration-brand-500'
        : 'text-slate-600 dark:text-gray-300 hover:text-brand-600 dark:hover:text-brand-400'
    }`;

  const mobileLinkClass = ({ isActive }: { isActive: boolean }) =>
    `block font-medium ${
      isActive
        ? 'text-brand-600 dark:text-brand-400 font-semibold underline underline-offset-4 decoration-2 decoration-brand-500'
        : 'text-slate-600 dark:text-gray-300'
    }`;

  return (
    <nav className="sticky top-0 z-50 glass border-b border-brand-100/70 dark:border-slate-800 px-4 md:px-8 py-3.5">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <Link to="/" className="flex items-center gap-2.5 group">
          <div className="bg-brand-500 p-2 rounded-xl text-white group-hover:bg-brand-600 transition-colors shadow-sm shadow-brand-500/30">
            <Briefcase size={22} />
          </div>
          <span className="font-extrabold text-xl tracking-tight text-slate-800 dark:text-white">ONLY JOBS</span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {!user && <NavLink to="/" end className={navLinkClass}>Home</NavLink>}
          <NavLink to="/jobs" className={navLinkClass}>Find Jobs</NavLink>

          <div className="flex items-center gap-4 pl-2">
            <button onClick={toggleTheme} className="p-2 rounded-full hover:bg-brand-50 dark:hover:bg-slate-800 text-slate-500 dark:text-gray-400 transition-colors">
              {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
            </button>

            {user ? (
              <div className="flex items-center gap-4">
                {/* {user.isWalletConnected ? (
                  <div className="flex items-center gap-2 px-3 py-1.5 bg-brand-50 dark:bg-green-900/20 border border-brand-200 dark:border-green-800 rounded-full text-brand-700 dark:text-green-400 text-xs font-semibold">
                    <ShieldCheck size={14} />
                    <span>Verified Identity</span>
                  </div>
                ) : (
                  <button
                    onClick={connectWallet}
                    className="flex items-center gap-2 px-3 py-1.5 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-full text-slate-700 dark:text-gray-300 text-xs font-semibold transition-all"
                  >
                    <Wallet size={14} />
                    <span>Connect Wallet</span>
                  </button>
                )} */}

                <NavLink
                  to={getDashboardLink()}
                  className={({ isActive }) =>
                    `flex items-center gap-2 font-medium transition-colors ${
                      isActive
                        ? 'text-brand-600 dark:text-brand-400 font-semibold underline underline-offset-8 decoration-2 decoration-brand-500'
                        : 'text-slate-700 dark:text-gray-300 hover:text-brand-600'
                    }`
                  }
                >
                  <User size={20} />
                  <span>Dashboard</span>
                </NavLink>
                <button onClick={handleLogout} className="flex items-center gap-2 text-slate-400 hover:text-red-500 transition-colors" aria-label="Sign out">
                  <LogOut size={20} />
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-3">
                <Link to="/login" className="text-slate-700 dark:text-gray-200 hover:text-brand-600 font-semibold text-[15px] transition-colors">
                  Login
                </Link>
                <Link to="/login" className="px-5 py-2.5 bg-brand-500 hover:bg-brand-600 text-white font-semibold rounded-full transition-all shadow-md shadow-brand-500/25 hover:-translate-y-0.5">
                  Register Now
                </Link>
              </div>
            )}
          </div>
        </div>

        {/* Mobile menu toggle */}
        <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="md:hidden text-slate-600 dark:text-gray-400">
          {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden mt-4 pb-4 space-y-4 border-t border-brand-100 dark:border-slate-800 pt-4">
          {!user && <NavLink to="/" end className={mobileLinkClass} onClick={() => setIsMenuOpen(false)}>Home</NavLink>}
          <NavLink to="/jobs" className={mobileLinkClass} onClick={() => setIsMenuOpen(false)}>Find Jobs</NavLink>
          {user ? (
            <>
              <NavLink to={getDashboardLink()} className={mobileLinkClass} onClick={() => setIsMenuOpen(false)}>Dashboard</NavLink>
              <button onClick={handleLogout} className="block text-red-500 font-medium">Sign Out</button>
            </>
          ) : (
            <div className="flex flex-col gap-3 pt-1">
              <Link to="/login" className="text-slate-700 dark:text-gray-200 font-semibold" onClick={() => setIsMenuOpen(false)}>Login</Link>
              <Link to="/login" className="px-5 py-2.5 bg-brand-500 text-white font-semibold rounded-full text-center" onClick={() => setIsMenuOpen(false)}>Register Now</Link>
            </div>
          )}
          <button onClick={toggleTheme} className="flex items-center gap-2 text-slate-600 dark:text-gray-300">
            {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
            <span>{isDarkMode ? 'Light Mode' : 'Dark Mode'}</span>
          </button>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
