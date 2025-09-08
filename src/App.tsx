import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import LoginPage from './components/Auth/LoginPage';
import RegisterPage from './components/Auth/RegisterPage';
import SuperAdminDashboard from './components/SuperAdmin/SuperAdminDashboard';
import Dashboard from './components/Dashboard/Dashboard';
import EmailApp from './components/Apps/EmailApp';
import DocsApp from './components/Apps/DocsApp';
import SheetsApp from './components/Apps/SheetsApp';
import DriveApp from './components/Apps/DriveApp';
import CalendarApp from './components/Apps/CalendarApp';
import MeetApp from './components/Apps/MeetApp';
import AdminPanel from './components/Admin/AdminPanel';
import CustomDomainManager from './components/Admin/CustomDomainManager';
import { AppProvider } from './contexts/AppContext';

export type AppType = 'dashboard' | 'email' | 'docs' | 'sheets' | 'drive' | 'calendar' | 'meet' | 'admin';

const ProtectedRoute: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { user, loading } = useAuth();
  
  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl flex items-center justify-center mb-4 mx-auto">
            <span className="text-white font-bold text-2xl">WS</span>
          </div>
          <p className="text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }
  
  if (!user) {
    return <Navigate to="/login" replace />;
  }
  
  return <>{children}</>;
};

const WorkspaceApp: React.FC = () => {
  const [currentApp, setCurrentApp] = useState<AppType>('dashboard');
  const { user } = useAuth();

  const renderApp = () => {
    switch (currentApp) {
      case 'email':
        return <EmailApp />;
      case 'docs':
        return <DocsApp />;
      case 'sheets':
        return <SheetsApp />;
      case 'drive':
        return <DriveApp />;
      case 'calendar':
        return <CalendarApp />;
      case 'meet':
        return <MeetApp />;
      case 'admin':
        return user?.role === 'super_admin' ? <SuperAdminDashboard /> : <AdminPanel />;
      default:
        return <Dashboard onAppSelect={setCurrentApp} />;
    }
  };

  return (
    <AppProvider value={{ currentApp, setCurrentApp }}>
      <div className="min-h-screen bg-white">
        {renderApp()}
      </div>
    </AppProvider>
  );
};

function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/*" element={
            <ProtectedRoute>
              <WorkspaceApp />
            </ProtectedRoute>
          } />
          <Route path="/" element={<Navigate to="/dashboard" replace />} />
        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;