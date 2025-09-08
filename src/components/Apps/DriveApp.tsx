import React, { useState } from 'react';
import Header from '../Common/Header';
import { 
  FolderPlus, Upload, Search, Grid3x3, List, 
  FileText, BarChart3, Image, Video, Music, Archive,
  Star, Share, MoreHorizontal, Download, Trash2, Eye,
  Filter, Calendar, Users, Cloud
} from 'lucide-react';

const DriveApp: React.FC = () => {
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [selectedItems, setSelectedItems] = useState<string[]>([]);
  const [currentFolder, setCurrentFolder] = useState('My Drive');

  const folders = [
    { id: '1', name: 'Documents', type: 'folder', items: 24, modified: '2 days ago', owner: 'You' },
    { id: '2', name: 'Projects', type: 'folder', items: 12, modified: '1 week ago', owner: 'You' },
    { id: '3', name: 'Marketing Assets', type: 'folder', items: 45, modified: '3 days ago', owner: 'Sarah Johnson', shared: true },
    { id: '4', name: 'Team Resources', type: 'folder', items: 18, modified: '5 days ago', owner: 'Mike Chen', shared: true },
  ];

  const files = [
    { id: '5', name: 'Q4 Budget Analysis.xlsx', type: 'spreadsheet', size: '2.4 MB', modified: '2 hours ago', owner: 'You', starred: true },
    { id: '6', name: 'Marketing Strategy 2024.docx', type: 'document', size: '1.2 MB', modified: '4 hours ago', owner: 'You', starred: false },
    { id: '7', name: 'Team Photo.jpg', type: 'image', size: '8.3 MB', modified: '1 day ago', owner: 'Emma Wilson', shared: true },
    { id: '8', name: 'Product Demo.mp4', type: 'video', size: '127 MB', modified: '2 days ago', owner: 'You', starred: false },
    { id: '9', name: 'Client Presentation.pdf', type: 'pdf', size: '5.1 MB', modified: '3 days ago', owner: 'Sarah Johnson', shared: true },
    { id: '10', name: 'Audio Notes.mp3', type: 'audio', size: '15.2 MB', modified: '1 week ago', owner: 'You', starred: true },
  ];

  const allItems = [...folders, ...files];

  const getFileIcon = (type: string) => {
    switch (type) {
      case 'folder':
        return <FolderPlus className="w-6 h-6 text-blue-500" />;
      case 'document':
        return <FileText className="w-6 h-6 text-blue-500" />;
      case 'spreadsheet':
        return <BarChart3 className="w-6 h-6 text-green-500" />;
      case 'image':
        return <Image className="w-6 h-6 text-purple-500" />;
      case 'video':
        return <Video className="w-6 h-6 text-red-500" />;
      case 'audio':
        return <Music className="w-6 h-6 text-orange-500" />;
      case 'pdf':
        return <Archive className="w-6 h-6 text-red-600" />;
      default:
        return <FileText className="w-6 h-6 text-gray-500" />;
    }
  };

  const toggleItemSelection = (itemId: string) => {
    setSelectedItems(prev =>
      prev.includes(itemId)
        ? prev.filter(id => id !== itemId)
        : [...prev, itemId]
    );
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      {/* Drive Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <h1 className="text-xl font-semibold text-gray-900">{currentFolder}</h1>
              <div className="flex items-center space-x-2">
                <button className="flex items-center space-x-2 bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 transition-colors">
                  <Upload className="w-4 h-4" />
                  <span>Upload</span>
                </button>
                <button className="flex items-center space-x-2 border border-gray-300 px-4 py-2 rounded hover:bg-gray-50 transition-colors">
                  <FolderPlus className="w-4 h-4" />
                  <span>New Folder</span>
                </button>
              </div>
            </div>
            
            <div className="flex items-center space-x-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                <input
                  type="text"
                  placeholder="Search in Drive"
                  className="pl-9 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 w-64"
                />
              </div>
              <div className="flex items-center border border-gray-300 rounded">
                <button
                  onClick={() => setViewMode('grid')}
                  className={`p-2 ${viewMode === 'grid' ? 'bg-blue-500 text-white' : 'text-gray-600 hover:bg-gray-100'}`}
                >
                  <Grid3x3 className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setViewMode('list')}
                  className={`p-2 ${viewMode === 'list' ? 'bg-blue-500 text-white' : 'text-gray-600 hover:bg-gray-100'}`}
                >
                  <List className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="flex">
        {/* Sidebar */}
        <div className="w-64 bg-white border-r border-gray-200 min-h-[calc(100vh-64px)]">
          <nav className="p-4">
            <div className="space-y-2">
              <button className="w-full flex items-center space-x-3 px-3 py-2 rounded-lg bg-blue-50 text-blue-600">
                <Cloud className="w-5 h-5" />
                <span>My Drive</span>
              </button>
              <button className="w-full flex items-center space-x-3 px-3 py-2 rounded-lg text-gray-700 hover:bg-gray-100">
                <Users className="w-5 h-5" />
                <span>Shared with me</span>
              </button>
              <button className="w-full flex items-center space-x-3 px-3 py-2 rounded-lg text-gray-700 hover:bg-gray-100">
                <Star className="w-5 h-5" />
                <span>Starred</span>
              </button>
              <button className="w-full flex items-center space-x-3 px-3 py-2 rounded-lg text-gray-700 hover:bg-gray-100">
                <Calendar className="w-5 h-5" />
                <span>Recent</span>
              </button>
              <button className="w-full flex items-center space-x-3 px-3 py-2 rounded-lg text-gray-700 hover:bg-gray-100">
                <Trash2 className="w-5 h-5" />
                <span>Trash</span>
              </button>
            </div>
            
            <div className="mt-6 pt-6 border-t border-gray-200">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-gray-600">Storage</span>
                <span className="text-sm text-gray-900">15.2 GB of 100 GB used</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div className="bg-blue-500 h-2 rounded-full" style={{ width: '15.2%' }}></div>
              </div>
            </div>
          </nav>
        </div>

        {/* Main Content */}
        <div className="flex-1 p-6">
          {selectedItems.length > 0 && (
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
              <div className="flex items-center justify-between">
                <span className="text-blue-700 font-medium">
                  {selectedItems.length} item{selectedItems.length > 1 ? 's' : ''} selected
                </span>
                <div className="flex space-x-2">
                  <button className="flex items-center space-x-1 px-3 py-1 bg-white border border-blue-200 rounded text-blue-700 hover:bg-blue-50">
                    <Download className="w-4 h-4" />
                    <span>Download</span>
                  </button>
                  <button className="flex items-center space-x-1 px-3 py-1 bg-white border border-blue-200 rounded text-blue-700 hover:bg-blue-50">
                    <Share className="w-4 h-4" />
                    <span>Share</span>
                  </button>
                  <button className="flex items-center space-x-1 px-3 py-1 bg-white border border-blue-200 rounded text-red-700 hover:bg-red-50">
                    <Trash2 className="w-4 h-4" />
                    <span>Delete</span>
                  </button>
                </div>
              </div>
            </div>
          )}

          {viewMode === 'grid' ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
              {allItems.map((item) => (
                <div
                  key={item.id}
                  className={`bg-white rounded-lg border-2 transition-all cursor-pointer group hover:shadow-md ${
                    selectedItems.includes(item.id) 
                      ? 'border-blue-500 shadow-md' 
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                  onClick={() => toggleItemSelection(item.id)}
                >
                  <div className="p-4">
                    <div className="flex items-start justify-between mb-3">
                      {getFileIcon(item.type)}
                      <button className="opacity-0 group-hover:opacity-100 transition-opacity">
                        <MoreHorizontal className="w-4 h-4 text-gray-400 hover:text-gray-600" />
                      </button>
                    </div>
                    <h3 className="font-medium text-gray-900 mb-2 line-clamp-2">{item.name}</h3>
                    <div className="text-sm text-gray-500 space-y-1">
                      <p>Modified {item.modified}</p>
                      {'size' in item && <p>{item.size}</p>}
                      {'items' in item && <p>{item.items} items</p>}
                      <div className="flex items-center justify-between">
                        <span>{item.owner}</span>
                        <div className="flex space-x-1">
                          {'shared' in item && item.shared && (
                            <Users className="w-4 h-4 text-blue-500" />
                          )}
                          {'starred' in item && item.starred && (
                            <Star className="w-4 h-4 text-yellow-400 fill-current" />
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="bg-white rounded-lg border border-gray-200">
              <div className="px-6 py-3 border-b border-gray-200 bg-gray-50">
                <div className="grid grid-cols-12 gap-4 text-sm font-medium text-gray-600">
                  <div className="col-span-5">Name</div>
                  <div className="col-span-2">Owner</div>
                  <div className="col-span-2">Modified</div>
                  <div className="col-span-2">Size</div>
                  <div className="col-span-1"></div>
                </div>
              </div>
              <div className="divide-y divide-gray-200">
                {allItems.map((item) => (
                  <div
                    key={item.id}
                    className={`px-6 py-4 hover:bg-gray-50 cursor-pointer transition-colors ${
                      selectedItems.includes(item.id) ? 'bg-blue-50' : ''
                    }`}
                    onClick={() => toggleItemSelection(item.id)}
                  >
                    <div className="grid grid-cols-12 gap-4 items-center">
                      <div className="col-span-5 flex items-center space-x-3">
                        {getFileIcon(item.type)}
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium text-gray-900 truncate">{item.name}</p>
                          <div className="flex space-x-2">
                            {'shared' in item && item.shared && (
                              <Users className="w-3 h-3 text-blue-500" />
                            )}
                            {'starred' in item && item.starred && (
                              <Star className="w-3 h-3 text-yellow-400 fill-current" />
                            )}
                          </div>
                        </div>
                      </div>
                      <div className="col-span-2 text-sm text-gray-600">{item.owner}</div>
                      <div className="col-span-2 text-sm text-gray-600">{item.modified}</div>
                      <div className="col-span-2 text-sm text-gray-600">
                        {'size' in item ? item.size : `${item.items} items`}
                      </div>
                      <div className="col-span-1 flex justify-end">
                        <button className="p-1 hover:bg-gray-200 rounded">
                          <MoreHorizontal className="w-4 h-4 text-gray-400" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default DriveApp;