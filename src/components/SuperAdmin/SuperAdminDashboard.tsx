import React, { useState, useEffect } from 'react';
import { 
  Users, Building, DollarSign, TrendingUp, Globe, 
  Shield, Database, Activity, AlertTriangle, CheckCircle,
  Plus, Search, Filter, Download, Edit, Trash2, Eye,
  BarChart3, PieChart, LineChart, Settings, Mail
} from 'lucide-react';

interface OrganizationStats {
  id: string;
  name: string;
  domain: string;
  plan: string;
  users: number;
  storage: string;
  status: 'active' | 'suspended' | 'trial';
  revenue: number;
  lastActivity: string;
}

const SuperAdminDashboard: React.FC = () => {
  const [activeTab, setActiveTab] = useState('overview');
  const [organizations, setOrganizations] = useState<OrganizationStats[]>([]);
  const [loading, setLoading] = useState(true);

  const globalStats = [
    { label: 'Total Organizations', value: '2,847', change: '+12%', icon: Building, color: 'text-blue-600' },
    { label: 'Active Users', value: '45,231', change: '+8%', icon: Users, color: 'text-green-600' },
    { label: 'Monthly Revenue', value: '$284,750', change: '+23%', icon: DollarSign, color: 'text-purple-600' },
    { label: 'System Uptime', value: '99.9%', change: '+0.1%', icon: Activity, color: 'text-orange-600' },
  ];

  const recentOrganizations = [
    { id: '1', name: 'Acme Corporation', domain: 'acme', plan: 'Enterprise', users: 250, storage: '2.1 TB', status: 'active' as const, revenue: 2500, lastActivity: '2 hours ago' },
    { id: '2', name: 'TechStart Inc', domain: 'techstart', plan: 'Business', users: 45, storage: '450 GB', status: 'active' as const, revenue: 450, lastActivity: '1 day ago' },
    { id: '3', name: 'Global Solutions', domain: 'globalsol', plan: 'Enterprise', users: 180, storage: '1.8 TB', status: 'trial' as const, revenue: 0, lastActivity: '3 hours ago' },
    { id: '4', name: 'StartupXYZ', domain: 'startupxyz', plan: 'Starter', users: 12, storage: '120 GB', status: 'active' as const, revenue: 120, lastActivity: '5 hours ago' },
    { id: '5', name: 'MegaCorp Ltd', domain: 'megacorp', plan: 'Enterprise', users: 500, storage: '5.2 TB', status: 'suspended' as const, revenue: 5000, lastActivity: '1 week ago' },
  ];

  const systemHealth = [
    { service: 'API Gateway', status: 'healthy', uptime: '99.9%', responseTime: '45ms' },
    { service: 'Database Cluster', status: 'healthy', uptime: '99.8%', responseTime: '12ms' },
    { service: 'File Storage', status: 'warning', uptime: '98.5%', responseTime: '120ms' },
    { service: 'Email Service', status: 'healthy', uptime: '99.7%', responseTime: '200ms' },
    { service: 'Video Conferencing', status: 'healthy', uptime: '99.6%', responseTime: '80ms' },
  ];

  const tabs = [
    { id: 'overview', name: 'Overview', icon: BarChart3 },
    { id: 'organizations', name: 'Organizations', icon: Building },
    { id: 'users', name: 'Global Users', icon: Users },
    { id: 'billing', name: 'Billing', icon: DollarSign },
    { id: 'system', name: 'System Health', icon: Activity },
    { id: 'settings', name: 'Platform Settings', icon: Settings },
  ];

  useEffect(() => {
    // Simulate loading organizations
    setTimeout(() => {
      setOrganizations(recentOrganizations);
      setLoading(false);
    }, 1000);
  }, []);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'text-green-600 bg-green-50';
      case 'trial': return 'text-blue-600 bg-blue-50';
      case 'suspended': return 'text-red-600 bg-red-50';
      default: return 'text-gray-600 bg-gray-50';
    }
  };

  const getHealthColor = (status: string) => {
    switch (status) {
      case 'healthy': return 'text-green-600 bg-green-50';
      case 'warning': return 'text-yellow-600 bg-yellow-50';
      case 'error': return 'text-red-600 bg-red-50';
      default: return 'text-gray-600 bg-gray-50';
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Super Admin Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="w-10 h-10 bg-gradient-to-r from-red-500 to-pink-600 rounded-lg flex items-center justify-center">
                <Shield className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">Super Admin Dashboard</h1>
                <p className="text-gray-600">Platform-wide management and monitoring</p>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <button className="flex items-center space-x-2 bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 transition-colors">
                <Plus className="w-4 h-4" />
                <span>New Organization</span>
              </button>
              <button className="flex items-center space-x-2 border border-gray-300 px-4 py-2 rounded hover:bg-gray-50 transition-colors">
                <Download className="w-4 h-4" />
                <span>Export Data</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="flex">
        {/* Sidebar Navigation */}
        <div className="w-64 bg-white border-r border-gray-200 min-h-[calc(100vh-80px)]">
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
              {/* Global Stats */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {globalStats.map((stat, index) => (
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

              {/* Charts and System Health */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2 bg-white rounded-lg border border-gray-200 p-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Platform Growth</h3>
                  <div className="h-64 flex items-center justify-center bg-gray-50 rounded">
                    <div className="text-center text-gray-500">
                      <LineChart className="w-12 h-12 mx-auto mb-2" />
                      <p>Revenue & User Growth Chart</p>
                    </div>
                  </div>
                </div>

                <div className="bg-white rounded-lg border border-gray-200 p-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">System Health</h3>
                  <div className="space-y-4">
                    {systemHealth.map((service, index) => (
                      <div key={index} className="flex items-center justify-between">
                        <div>
                          <p className="text-sm font-medium text-gray-900">{service.service}</p>
                          <p className="text-xs text-gray-500">{service.uptime} uptime</p>
                        </div>
                        <div className="flex items-center space-x-2">
                          <span className={`px-2 py-1 text-xs rounded-full ${getHealthColor(service.status)}`}>
                            {service.status}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Recent Organizations */}
              <div className="bg-white rounded-lg border border-gray-200">
                <div className="px-6 py-4 border-b border-gray-200">
                  <h3 className="text-lg font-semibold text-gray-900">Recent Organizations</h3>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead className="bg-gray-50">
                      <tr>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Organization</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Plan</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Users</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Revenue</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                      {recentOrganizations.map((org) => (
                        <tr key={org.id} className="hover:bg-gray-50">
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div>
                              <p className="text-sm font-medium text-gray-900">{org.name}</p>
                              <p className="text-sm text-gray-500">{org.domain}.worksuite.com</p>
                            </div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <span className="px-2 py-1 text-xs font-medium bg-blue-100 text-blue-800 rounded-full">
                              {org.plan}
                            </span>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                            {org.users}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                            ${org.revenue}/mo
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <span className={`px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(org.status)}`}>
                              {org.status}
                            </span>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                            <div className="flex space-x-2">
                              <button className="text-blue-600 hover:text-blue-900">
                                <Eye className="w-4 h-4" />
                              </button>
                              <button className="text-gray-600 hover:text-gray-900">
                                <Edit className="w-4 h-4" />
                              </button>
                              <button className="text-red-600 hover:text-red-900">
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'organizations' && (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-semibold text-gray-900">Organization Management</h2>
                <div className="flex items-center space-x-3">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                    <input
                      type="text"
                      placeholder="Search organizations..."
                      className="pl-9 pr-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500 w-64"
                    />
                  </div>
                  <button className="p-2 border border-gray-300 rounded hover:bg-gray-50">
                    <Filter className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Organization Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {organizations.map((org) => (
                  <div key={org.id} className="bg-white rounded-lg border border-gray-200 p-6">
                    <div className="flex items-center justify-between mb-4">
                      <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
                        <Building className="w-6 h-6 text-white" />
                      </div>
                      <span className={`px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(org.status)}`}>
                        {org.status}
                      </span>
                    </div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">{org.name}</h3>
                    <p className="text-sm text-gray-500 mb-4">{org.domain}.worksuite.com</p>
                    
                    <div className="space-y-2 mb-4">
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-600">Plan:</span>
                        <span className="font-medium">{org.plan}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-600">Users:</span>
                        <span className="font-medium">{org.users}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-600">Storage:</span>
                        <span className="font-medium">{org.storage}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-600">Revenue:</span>
                        <span className="font-medium">${org.revenue}/mo</span>
                      </div>
                    </div>
                    
                    <div className="flex space-x-2">
                      <button className="flex-1 px-3 py-2 bg-blue-500 text-white text-sm rounded hover:bg-blue-600 transition-colors">
                        Manage
                      </button>
                      <button className="px-3 py-2 border border-gray-300 text-sm rounded hover:bg-gray-50 transition-colors">
                        <Mail className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'system' && (
            <div className="space-y-6">
              <h2 className="text-xl font-semibold text-gray-900">System Health & Monitoring</h2>
              
              {/* System Services */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {systemHealth.map((service, index) => (
                  <div key={index} className="bg-white rounded-lg border border-gray-200 p-6">
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="text-lg font-semibold text-gray-900">{service.service}</h3>
                      <span className={`px-2 py-1 text-xs font-medium rounded-full ${getHealthColor(service.status)}`}>
                        {service.status}
                      </span>
                    </div>
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-600">Uptime:</span>
                        <span className="font-medium">{service.uptime}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-600">Response Time:</span>
                        <span className="font-medium">{service.responseTime}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Database Stats */}
              <div className="bg-white rounded-lg border border-gray-200 p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Database Performance</h3>
                <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                  <div className="text-center">
                    <p className="text-2xl font-bold text-blue-600">2.4TB</p>
                    <p className="text-sm text-gray-600">Total Storage</p>
                  </div>
                  <div className="text-center">
                    <p className="text-2xl font-bold text-green-600">1,247</p>
                    <p className="text-sm text-gray-600">Active Connections</p>
                  </div>
                  <div className="text-center">
                    <p className="text-2xl font-bold text-purple-600">12ms</p>
                    <p className="text-sm text-gray-600">Avg Query Time</p>
                  </div>
                  <div className="text-center">
                    <p className="text-2xl font-bold text-orange-600">99.8%</p>
                    <p className="text-sm text-gray-600">Uptime</p>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default SuperAdminDashboard;