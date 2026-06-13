
import React from 'react';
import { HashRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { ThemeProvider } from './context/ThemeContext';
import LandingPage from './pages/LandingPage';
import LoginPage from './pages/LoginPage';
import JobSeekerDashboard from './pages/JobSeekerDashboard';
import ReferrerDashboard from './pages/ReferrerDashboard';
import JobBoard from './pages/JobBoard';
import JobDetails from './pages/JobDetails';
import { UserRole } from './types';
import Navbar from './components/Navbar';

const ProtectedRoute: React.FC<{ children: React.ReactNode; allowedRoles?: UserRole[] }> = ({ children, allowedRoles }) => {
  const { user, initializing } = useAuth();
  // Wait for the session-restore (/api/auth/me) to resolve before deciding,
  // so a page reload doesn't redirect to /login prematurely.
  if (initializing) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <div className="w-10 h-10 border-2 border-brand-200 border-t-brand-500 rounded-full animate-spin" />
      </div>
    );
  }
  if (!user) return <Navigate to="/login" />;
  if (allowedRoles && !allowedRoles.includes(user.role)) return <Navigate to="/" />;
  return <>{children}</>;
};

const AppContent: React.FC = () => (
  <div className="min-h-screen flex flex-col bg-mint-50 dark:bg-slate-950 transition-colors duration-300">
    <Navbar />
    <main className="flex-grow">
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<LoginPage />} />
        
        <Route path="/jobs" element={
          <ProtectedRoute allowedRoles={[UserRole.JOB_SEEKER]}>
            <JobBoard />
          </ProtectedRoute>
        } />
        
        <Route path="/jobs/:id" element={
          <ProtectedRoute allowedRoles={[UserRole.JOB_SEEKER]}>
            <JobDetails />
          </ProtectedRoute>
        } />

        <Route path="/dashboard/seeker" element={
          <ProtectedRoute allowedRoles={[UserRole.JOB_SEEKER]}>
            <JobSeekerDashboard />
          </ProtectedRoute>
        } />

        <Route path="/dashboard/referrer" element={
          <ProtectedRoute allowedRoles={[UserRole.REFERRER]}>
            <ReferrerDashboard />
          </ProtectedRoute>
        } />
      </Routes>
    </main>
    <footer className="bg-white dark:bg-slate-900 border-t border-gray-100 dark:border-slate-800 py-8 px-4 text-center text-gray-500 text-sm">
      <p>© 2024 ONLY JOBS. Get Referred. Get Hired.</p>
    </footer>
  </div>
);

const App: React.FC = () => (
  <ThemeProvider>
    <Router>
      <AuthProvider>
        <AppContent />
      </AuthProvider>
    </Router>
  </ThemeProvider>
);

export default App;
