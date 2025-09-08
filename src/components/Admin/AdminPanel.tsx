import React, { useState } from 'react';
import Header from '../Common/Header';
import CustomDomainManager from './CustomDomainManager';
import { useAuth } from '../../contexts/AuthContext';
import { 
  Users, BarChart3, Settings, Shield, Database, 
  Activity, AlertTriangle, CheckCircle, Clock,
  Plus, Search, Filter, Download, Edit, Trash2,
  Mail, UserPlus, Key, Globe, HardDrive
} from 'lucide-react';

const AdminPanel: React.FC = () => {
  const [activeTab, setActiveTab] = useState('overview');
  const { organization } = useAuth();

  const stats = [
    { label: 'Total Users', value: '1,247', change: '+12%', icon: Users, color: 'text-blue-600' },
    { label: 'Active Sessions', value: '324', change: '+8%', icon: Activity, color: 'text-green-600' },
    { label: 'Storage Used', value: '2.1 TB', change: '+15%', icon: HardDrive, color: 'text-purple-600' },
    { label: 'Monthly Revenue', value: '$24,580', change: '+23%', icon: BarChart3, color: 'text-orange-600' },
  ];

  const recentUsers = [
    { id: 1, name: 'Alice Johnson', email: 'alice@company.com', role: 'Admin', lastLogin: '2 hours ago', status: 'Active' },
    { id: 2, name: 'Bob Smith', email: 'bob@company.com', role: 'User', lastLogin: '1 day ago', status: 'Active' },
    { id: 3, name: 'Carol Davis', email: 'carol@company.com', role: 'Manager', lastLogin: '3 days ago', status: 'Inactive' },
    { id: 4, name: 'David Wilson', email: 'david@company.com', role: 'User', lastLogin: '5 hours ago', status: 'Active' },
    { id: 5, name: 'Eva Brown', email: 'eva@company.com', role: 'Admin', lastLogin: '1 hour ago', status: 'Active' },
  ];

  const systemLogs = [
    { id: 1, type: 'info', message: 'System backup completed successfully', timestamp: '2024-01-15 09:30:00', severity: 'low' },
    { id: 2, type: 'warning', message: 'High CPU usage detected on server-02', timestamp: '2024-01-15 08:45:00', severity: 'medium' },
    { id: 3, type: 'error', message: 'Failed login attempt from IP 192.168.1.100', timestamp: '2024-01-15 08:15:00', severity: 'high' },
    { id: 4, type: 'info', message: 'New user registration: john.doe@company.com', timestamp: '2024-01-15 07:30:00', severity: 'low' },
  ];

  const tabs = [
    { id: 'overview', name: 'Overview', icon: BarChart3 },
    { id: 'users', name: 'Users', icon: Users },
    { id: 'security', name: 'Security', icon: Shield },
    { id: 'system', name: 'System', icon: Settings },
    { id: 'logs', name: 'Logs', icon: Activity },
    { id: 'domains', name: 'Custom Domains', icon: Globe },
  ];

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'high': return 'text-red-600 bg-red-50';
      case 'medium': return 'text-yellow-600 bg-yellow-50';
      default: return 'text-green-600 bg-green-50';
    }
  };

  const getStatusColor = (status: string) => {
    return status === 'Active' ? 'text-green-600 bg-green-50' : 'text-gray-600 bg-gray-50';
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      {/* Admin Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="px-6 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Admin Dashboard</h1>
              <p className="text-gray-600">Manage your {organization?.name} workspace</p>
            </div>
            <div className="flex items-center space-x-3">
              <button className="flex items-center space-x-2 bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 transition-colors">
                <UserPlus className="w-4 h-4" />
                <span>Add User</span>
              </button>
              <button className="flex items-center space-x-2 border border-gray-300 px-4 py-2 rounded hover:bg-gray-50 transition-colors">
                <Download className="w-4 h-4" />
                <span>Export</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="flex">
        {/* Sidebar Navigation */}
        <div className="w-64 bg-white border-r border-gray-200 min-h-[calc(100vh-128px)]">
          <nav className="p-4">
            <div className="space-y-2">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`w-full flex items-center space-x-3 px-3 py-2 rounded-lg transition-colors ${
                    activeTab === tab.id 
                      ? 'bg-blue-50 text-blue-600 border border-blue-200' 
                      : 'text-gray-700 hover:bg-gray-100'
                  }`}
                >
                  <tab.icon className="w-5 h-5" />
                  <span>{tab.name}</span>
                </button>
              ))}
            </div>
          </nav>
        </div>

        {/* Main Content */}
        <div className="flex-1 p-6">
          {activeTab === 'overview' && (
            <div className="space-y-6">
              {/* Stats Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {stats.map((stat, index) => (
                  <div key={index} className="bg-white p-6 rounded-lg border border-gray-200">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm text-gray-600 mb-1">{stat.label}</p>
                        <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                        <p className="text-sm text-green-600">{stat.change} vs last month</p>
                      </div>
                      <div className={`w-12 h-12 ${stat.color} bg-opacity-10 rounded-lg flex items-center justify-center`}>
                        <stat.icon className={`w-6 h-6 ${stat.color}`} />
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Charts and Activity */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2 bg-white rounded-lg border border-gray-200 p-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Usage Analytics</h3>
                  <div className="h-64 flex items-center justify-center bg-gray-50 rounded">
                    <div className="text-center text-gray-500">
                      <BarChart3 className="w-12 h-12 mx-auto mb-2" />
                      <p>Analytics Chart Placeholder</p>
                    </div>
                  </div>
                </div>

                <div className="bg-white rounded-lg border border-gray-200 p-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">System Health</h3>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-gray-600">Database</span>
                      <div className="flex items-center space-x-2">
                        <CheckCircle className="w-4 h-4 text-green-500" />
                        <span className="text-green-600 text-sm">Healthy</span>
                      </div>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-gray-600">API Services</span>
                      <div className="flex items-center space-x-2">
                        <CheckCircle className="w-4 h-4 text-green-500" />
                        <span className="text-green-600 text-sm">Operational</span>
                      </div>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-gray-600">Email Service</span>
                      <div className="flex items-center space-x-2">
                        <AlertTriangle className="w-4 h-4 text-yellow-500" />
                        <span className="text-yellow-600 text-sm">Warning</span>
                      </div>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-gray-600">Backup System</span>
                      <div className="flex items-center space-x-2">
                        <CheckCircle className="w-4 h-4 text-green-500" />
                        <span className="text-green-600 text-sm">Active</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'users' && (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-semibold text-gray-900">User Management</h2>
                <div className="flex items-center space-x-3">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                    <input
                      type="text"
                      placeholder="Search users..."
                      className="pl-9 pr-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500 w-64"
                    />
                  </div>
                  <button className="p-2 border border-gray-300 rounded hover:bg-gray-50">
                    <Filter className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
                <div className="px-6 py-4 border-b border-gray-200 bg-gray-50">
                  <div className="grid grid-cols-12 gap-4 text-sm font-medium text-gray-600">
                    <div className="col-span-3">User</div>
                    <div className="col-span-2">Role</div>
                    <div className="col-span-2">Last Login</div>
                    <div className="col-span-2">Status</div>
                    <div className="col-span-3">Actions</div>
                  </div>
                </div>
                <div className="divide-y divide-gray-200">
                  {recentUsers.map((user) => (
                    <div key={user.id} className="px-6 py-4 hover:bg-gray-50">
                      <div className="grid grid-cols-12 gap-4 items-center">
                        <div className="col-span-3">
                          <div className="flex items-center space-x-3">
                            <div className="w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center text-white font-medium">
                              {user.name.charAt(0)}
                            </div>
                            <div>
                              <p className="font-medium text-gray-900">{user.name}</p>
                              <p className="text-sm text-gray-500">{user.email}</p>
                            </div>
                          </div>
                        </div>
                        <div className="col-span-2">
                          <span className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded-full">
                            {user.role}
                          </span>
                        </div>
                        <div className="col-span-2 text-sm text-gray-600">{user.lastLogin}</div>
                        <div className="col-span-2">
                          <span className={`px-2 py-1 text-xs rounded-full ${getStatusColor(user.status)}`}>
                            {user.status}
                          </span>
                        </div>
                        <div className="col-span-3 flex space-x-2">
                          <button className="p-1 hover:bg-gray-200 rounded">
                            <Edit className="w-4 h-4 text-gray-600" />
                          </button>
                          <button className="p-1 hover:bg-gray-200 rounded">
                            <Key className="w-4 h-4 text-gray-600" />
                          </button>
                          <button className="p-1 hover:bg-gray-200 rounded">
                            <Mail className="w-4 h-4 text-gray-600" />
                          </button>
                          <button className="p-1 hover:bg-gray-200 rounded">
                            <Trash2 className="w-4 h-4 text-red-600" />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {activeTab === 'security' && (
            <div className="space-y-6">
              <h2 className="text-xl font-semibold text-gray-900">Security Settings</h2>
              
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="bg-white rounded-lg border border-gray-200 p-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Authentication</h3>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-medium">Two-Factor Authentication</p>
                        <p className="text-sm text-gray-600">Require 2FA for all users</p>
                      </div>
                      <button className="bg-blue-500 relative inline-flex h-6 w-11 flex-shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out">
                        <span className="translate-x-5 pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow"></span>
                      </button>
                    </div>
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-medium">Session Timeout</p>
                        <p className="text-sm text-gray-600">Auto logout after inactivity</p>
                      </div>
                      <select className="border border-gray-300 rounded px-3 py-1">
                        <option>30 minutes</option>
                        <option>1 hour</option>
                        <option>2 hours</option>
                        <option>Never</option>
                      </select>
                    </div>
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-medium">Password Policy</p>
                        <p className="text-sm text-gray-600">Minimum requirements</p>
                      </div>
                      <button className="text-blue-600 hover:text-blue-700">Configure</button>
                    </div>
                  </div>
                </div>

                <div className="bg-white rounded-lg border border-gray-200 p-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Access Control</h3>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-medium">IP Restrictions</p>
                        <p className="text-sm text-gray-600">Limit access by IP address</p>
                      </div>
                      <button className="text-blue-600 hover:text-blue-700">Manage</button>
                    </div>
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-medium">Device Management</p>
                        <p className="text-sm text-gray-600">Control device access</p>
                      </div>
                      <button className="text-blue-600 hover:text-blue-700">Configure</button>
                    </div>
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-medium">Single Sign-On</p>
                        <p className="text-sm text-gray-600">SAML/OAuth integration</p>
                      </div>
                      <button className="text-blue-600 hover:text-blue-700">Setup</button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'logs' && (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-semibold text-gray-900">System Logs</h2>
                <div className="flex items-center space-x-3">
                  <select className="border border-gray-300 rounded px-3 py-2">
                    <option>All Levels</option>
                    <option>Error</option>
                    <option>Warning</option>
                    <option>Info</option>
                  </select>
                  <button className="flex items-center space-x-2 border border-gray-300 px-4 py-2 rounded hover:bg-gray-50">
                    <Download className="w-4 h-4" />
                    <span>Export</span>
                  </button>
                </div>
              </div>

              <div className="bg-white rounded-lg border border-gray-200">
                <div className="px-6 py-4 border-b border-gray-200 bg-gray-50">
                  <div className="grid grid-cols-12 gap-4 text-sm font-medium text-gray-600">
                    <div className="col-span-2">Severity</div>
                    <div className="col-span-6">Message</div>
                    <div className="col-span-3">Timestamp</div>
                    <div className="col-span-1">Actions</div>
                  </div>
                </div>
                <div className="divide-y divide-gray-200">
                  {systemLogs.map((log) => (
                    <div key={log.id} className="px-6 py-4">
                      <div className="grid grid-cols-12 gap-4 items-center">
                        <div className="col-span-2">
                          <span className={`px-2 py-1 text-xs rounded-full ${getSeverityColor(log.severity)}`}>
                            {log.severity.toUpperCase()}
                          </span>
                        </div>
                        <div className="col-span-6">
                          <p className="text-sm text-gray-900">{log.message}</p>
                        </div>
                        <div className="col-span-3 text-sm text-gray-600 flex items-center">
                          <Clock className="w-4 h-4 mr-1" />
                          {log.timestamp}
                        </div>
                        <div className="col-span-1">
                          <button className="p-1 hover:bg-gray-200 rounded">
                            <MoreHorizontal className="w-4 h-4 text-gray-600" />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {activeTab === 'domains' && <CustomDomainManager />}
        </div>
      </div>
    </div>
  );
};

export default AdminPanel;