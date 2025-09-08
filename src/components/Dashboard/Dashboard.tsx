import React from 'react';
import Header from '../Common/Header';
import { 
  Mail, FileText, BarChart3, FolderOpen, Calendar, 
  Video, Users, TrendingUp, Clock, Star 
} from 'lucide-react';
import { AppType } from '../../contexts/AppContext';
import { useAuth } from '../../contexts/AuthContext';

interface DashboardProps {
  onAppSelect: (app: AppType) => void;
}

const Dashboard: React.FC<DashboardProps> = ({ onAppSelect }) => {
  const { user, organization } = useAuth();

  const quickActions = [
    { icon: Mail, label: 'New Email', color: 'bg-red-500', app: 'email' as AppType },
    { icon: FileText, label: 'New Document', color: 'bg-blue-500', app: 'docs' as AppType },
    { icon: BarChart3, label: 'New Spreadsheet', color: 'bg-green-500', app: 'sheets' as AppType },
    { icon: Video, label: 'Start Meeting', color: 'bg-pink-500', app: 'meet' as AppType },
  ];

  const recentFiles = [
    { name: 'Q4 Marketing Strategy', type: 'Document', modified: '2 hours ago', color: 'bg-blue-100 text-blue-600' },
    { name: 'Budget Analysis 2024', type: 'Spreadsheet', modified: '1 day ago', color: 'bg-green-100 text-green-600' },
    { name: 'Team Presentation', type: 'Slides', modified: '3 days ago', color: 'bg-orange-100 text-orange-600' },
    { name: 'Project Timeline', type: 'Document', modified: '1 week ago', color: 'bg-blue-100 text-blue-600' },
  ];

  const upcomingEvents = [
    { title: 'Team Standup', time: '9:00 AM', type: 'Meeting' },
    { title: 'Client Presentation', time: '2:00 PM', type: 'Presentation' },
    { title: 'Project Deadline', time: 'Tomorrow', type: 'Task' },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <main className="max-w-7xl mx-auto px-4 py-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Welcome back, {user?.firstName}</h1>
          <p className="text-gray-600">Here's what's happening with your workspace today.</p>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {quickActions.map((action, index) => (
            <button
              key={index}
              onClick={() => onAppSelect(action.app)}
              className="bg-white rounded-lg p-6 shadow-sm border border-gray-200 hover:shadow-md transition-all hover:scale-105 group"
            >
              <div className={`w-12 h-12 ${action.color} rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                <action.icon className="w-6 h-6 text-white" />
              </div>
              <h3 className="font-medium text-gray-900">{action.label}</h3>
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Recent Files */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-lg shadow-sm border border-gray-200">
              <div className="p-6 border-b border-gray-200">
                <div className="flex items-center justify-between">
                  <h2 className="text-lg font-semibold text-gray-900 flex items-center">
                    <Clock className="w-5 h-5 mr-2" />
                    Recent Files
                  </h2>
                  <button
                    onClick={() => onAppSelect('drive')}
                    className="text-blue-500 hover:text-blue-600 text-sm font-medium"
                  >
                    View all
                  </button>
                </div>
              </div>
              <div className="p-6">
                <div className="space-y-4">
                  {recentFiles.map((file, index) => (
                    <div key={index} className="flex items-center justify-between p-3 hover:bg-gray-50 rounded-lg cursor-pointer">
                      <div className="flex items-center space-x-3">
                        <div className={`w-10 h-10 ${file.color} rounded flex items-center justify-center`}>
                          <FileText className="w-5 h-5" />
                        </div>
                        <div>
                          <p className="font-medium text-gray-900">{file.name}</p>
                          <p className="text-sm text-gray-500">{file.type} • {file.modified}</p>
                        </div>
                      </div>
                      <button className="p-1 hover:bg-gray-200 rounded">
                        <Star className="w-4 h-4 text-gray-400" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Upcoming Events */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200">
              <div className="p-6 border-b border-gray-200">
                <h2 className="text-lg font-semibold text-gray-900 flex items-center">
                  <Calendar className="w-5 h-5 mr-2" />
                  Today's Schedule
                </h2>
              </div>
              <div className="p-6">
                <div className="space-y-4">
                  {upcomingEvents.map((event, index) => (
                    <div key={index} className="flex items-start space-x-3">
                      <div className="w-2 h-2 bg-blue-500 rounded-full mt-2"></div>
                      <div>
                        <p className="font-medium text-gray-900">{event.title}</p>
                        <p className="text-sm text-gray-500">{event.time}</p>
                      </div>
                    </div>
                  ))}
                </div>
                <button
                  onClick={() => onAppSelect('calendar')}
                  className="w-full mt-4 text-blue-500 hover:text-blue-600 text-sm font-medium"
                >
                  View full calendar
                </button>
              </div>
            </div>

            {/* Quick Stats */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200">
              <div className="p-6 border-b border-gray-200">
                <h2 className="text-lg font-semibold text-gray-900 flex items-center">
                  <TrendingUp className="w-5 h-5 mr-2" />
                  Workspace Stats
                </h2>
              </div>
              <div className="p-6">
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600">Total Files</span>
                    <span className="font-semibold text-gray-900">1,247</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600">Storage Used</span>
                    <span className="font-semibold text-gray-900">15.2 GB</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600">Team Members</span>
                    <span className="font-semibold text-gray-900">24</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Dashboard;