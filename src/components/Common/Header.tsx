import React, { useState } from 'react';
import { Search, Settings, User, Grid3x3, Bell } from 'lucide-react';
import { AppType, useApp } from '../../contexts/AppContext';
import { useAuth } from '../../contexts/AuthContext';

const Header: React.FC = () => {
  const { currentApp, setCurrentApp } = useApp();
  const { user, organization, logout } = useAuth();
  const [showApps, setShowApps] = useState(false);
  const [showProfile, setShowProfile] = useState(false);

  const apps = [
    { id: 'email', name: 'WorkMail', icon: '📧', color: 'bg-red-500' },
    { id: 'docs', name: 'WorkDocs', icon: '📝', color: 'bg-blue-500' },
    { id: 'sheets', name: 'WorkSheets', icon: '📊', color: 'bg-green-500' },
    { id: 'drive', name: 'WorkDrive', icon: '💾', color: 'bg-yellow-500' },
    { id: 'calendar', name: 'WorkCalendar', icon: '📅', color: 'bg-purple-500' },
    { id: 'meet', name: 'WorkMeet', icon: '📹', color: 'bg-pink-500' },
    { id: 'admin', name: 'Admin', icon: '⚙️', color: 'bg-gray-500' },
  ];

  return (
    <header className="bg-white border-b border-gray-200 px-4 py-2 flex items-center justify-between relative z-50">
      <div className="flex items-center space-x-4">
        <button
          onClick={() => setCurrentApp('dashboard')}
          className="flex items-center space-x-2 hover:bg-gray-100 rounded-lg px-3 py-2 transition-colors"
        >
          <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-600 rounded flex items-center justify-center">
            {organization?.settings?.customBranding?.logo ? (
              <img src={organization.settings.customBranding.logo} alt="Logo" className="w-6 h-6" />
            ) : (
              <span className="text-white font-bold text-sm">
                {organization?.settings?.customBranding?.companyName?.substring(0, 2) || 'WS'}
              </span>
            )}
          </div>
          <span className="text-gray-700 font-medium hidden sm:block">
            {organization?.settings?.customBranding?.companyName || 'WorkSuite'}
          </span>
        </button>
      </div>

      <div className="flex-1 max-w-2xl mx-4">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
          <input
            type="text"
            placeholder="Search across WorkSuite..."
            className="w-full pl-10 pr-4 py-2 bg-gray-100 rounded-full border border-transparent focus:border-blue-500 focus:bg-white focus:outline-none transition-all"
          />
        </div>
      </div>

      <div className="flex items-center space-x-2">
        <button className="p-2 hover:bg-gray-100 rounded-full transition-colors">
          <Bell className="w-5 h-5 text-gray-600" />
        </button>
        
        <div className="relative">
          <button
            onClick={() => setShowApps(!showApps)}
            className="p-2 hover:bg-gray-100 rounded-full transition-colors"
          >
            <Grid3x3 className="w-5 h-5 text-gray-600" />
          </button>
          
          {showApps && (
            <div className="absolute right-0 top-full mt-2 bg-white rounded-lg shadow-lg border border-gray-200 p-4 w-80">
              <div className="grid grid-cols-3 gap-4">
                {apps.map((app) => (
                  <button
                    key={app.id}
                    onClick={() => {
                      setCurrentApp(app.id as AppType);
                      setShowApps(false);
                    }}
                    className="flex flex-col items-center space-y-2 p-3 rounded-lg hover:bg-gray-50 transition-colors"
                  >
                    <div className={`w-12 h-12 ${app.color} rounded-lg flex items-center justify-center text-white text-xl`}>
                      {app.icon}
                    </div>
                    <span className="text-sm text-gray-700">{app.name}</span>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        <div className="relative">
          <button
            onClick={() => setShowProfile(!showProfile)}
            className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center hover:bg-blue-600 transition-colors"
          >
            <User className="w-5 h-5 text-white" />
          </button>
          
          {showProfile && (
            <div className="absolute right-0 top-full mt-2 bg-white rounded-lg shadow-lg border border-gray-200 p-4 w-64">
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center">
                  {user?.avatar ? (
                    <img src={user.avatar} alt="Avatar" className="w-12 h-12 rounded-full" />
                  ) : (
                    <span className="text-white font-bold text-lg">
                      {user?.firstName?.charAt(0)}{user?.lastName?.charAt(0)}
                    </span>
                  )}
                </div>
                <div>
                  <p className="font-medium text-gray-900">{user?.firstName} {user?.lastName}</p>
                  <p className="text-sm text-gray-500">{user?.email}</p>
                  <p className="text-xs text-gray-400">{organization?.name}</p>
                </div>
              </div>
              <div className="border-t pt-4">
                <button className="flex items-center space-x-2 w-full p-2 hover:bg-gray-50 rounded">
                  <Settings className="w-4 h-4 text-gray-500" />
                  <span className="text-gray-700">Account Settings</span>
                </button>
                <button 
                  onClick={logout}
                  className="flex items-center space-x-2 w-full p-2 hover:bg-gray-50 rounded text-red-600"
                >
                  <span>Sign Out</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;