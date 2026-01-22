
import React from 'react';
import { HashRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { ThemeProvider } from './context/ThemeContext';
import LandingPage from './pages/LandingPage';
import LoginPage from './pages/LoginPage';
import JobSeekerDashboard from './pages/JobSeekerDashboard';
import ReferrerDashboard from './pages/ReferrerDashboard';
import AdminDashboard from './pages/AdminDashboard';
import JobBoard from './pages/JobBoard';
import JobDetails from './pages/JobDetails';
import { UserRole } from './types';
import Navbar from './components/Navbar';

const ProtectedRoute: React.FC<{ children: React.ReactNode; allowedRoles?: UserRole[] }> = ({ children, allowedRoles }) => {
  const { user } = useAuth();
  if (!user) return <Navigate to="/login" />;
  if (allowedRoles && !allowedRoles.includes(user.role)) return <Navigate to="/" />;
  return <>{children}</>;
};

const AppContent: React.FC = () => {
  return (
    <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-slate-950 transition-colors duration-300">
      <Navbar />
      <main className="flex-grow">
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/jobs" element={<JobBoard />} />
          <Route path="/jobs/:id" element={<JobDetails />} />
          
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
          
          <Route path="/dashboard/admin" element={
            <ProtectedRoute allowedRoles={[UserRole.ADMIN]}>
              <AdminDashboard />
            </ProtectedRoute>
          } />
        </Routes>
      </main>
      <footer className="bg-white dark:bg-slate-900 border-t border-gray-200 dark:border-slate-800 py-8 px-4 text-center text-gray-500 text-sm">
        <p>© 2024 ONLY JOBS. Built for the modern workforce.</p>
      </footer>
    </div>
  );
};

const App: React.FC = () => {
  return (
    <ThemeProvider>
      <AuthProvider>
        <Router>
          <AppContent />
        </Router>
      </AuthProvider>
    </ThemeProvider>
  );
};

export default App;
