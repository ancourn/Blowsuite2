import React, { useState } from 'react';
import Header from '../Common/Header';
import { 
  Inbox, Send, Archive, Trash2, Star, Search, 
  Paperclip, Bold, Italic, Underline, Link, 
  MoreHorizontal, Reply, Forward, Filter
} from 'lucide-react';

const EmailApp: React.FC = () => {
  const [selectedEmail, setSelectedEmail] = useState<number | null>(null);
  const [showCompose, setShowCompose] = useState(false);
  const [currentFolder, setCurrentFolder] = useState('inbox');

  const folders = [
    { id: 'inbox', name: 'Inbox', icon: Inbox, count: 12 },
    { id: 'sent', name: 'Sent', icon: Send, count: 0 },
    { id: 'archive', name: 'Archive', icon: Archive, count: 0 },
    { id: 'trash', name: 'Trash', icon: Trash2, count: 3 },
  ];

  const emails = [
    {
      id: 1,
      from: 'Sarah Johnson',
      fromEmail: 'sarah.johnson@company.com',
      subject: 'Q4 Marketing Campaign Review',
      preview: 'Hi team, I wanted to share the latest metrics for our Q4 campaign...',
      time: '2 hours ago',
      read: false,
      starred: true,
      important: true,
    },
    {
      id: 2,
      from: 'Mike Chen',
      fromEmail: 'mike.chen@company.com',
      subject: 'Budget Approval Request',
      preview: 'Please review and approve the attached budget proposal for the next quarter...',
      time: '4 hours ago',
      read: true,
      starred: false,
      important: false,
    },
    {
      id: 3,
      from: 'Emma Wilson',
      fromEmail: 'emma.wilson@client.com',
      subject: 'Project Timeline Update',
      preview: 'Thank you for the update. The timeline looks good and we are ready to proceed...',
      time: '1 day ago',
      read: false,
      starred: false,
      important: true,
    },
  ];

  const selectedEmailData = emails.find(email => email.id === selectedEmail);

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <div className="flex h-[calc(100vh-64px)]">
        {/* Sidebar */}
        <div className="w-64 bg-white border-r border-gray-200 flex flex-col">
          <div className="p-4">
            <button
              onClick={() => setShowCompose(true)}
              className="w-full bg-blue-500 text-white rounded-lg px-4 py-2 font-medium hover:bg-blue-600 transition-colors flex items-center justify-center space-x-2"
            >
              <Send className="w-4 h-4" />
              <span>Compose</span>
            </button>
          </div>
          
          <nav className="flex-1 px-2">
            {folders.map((folder) => (
              <button
                key={folder.id}
                onClick={() => setCurrentFolder(folder.id)}
                className={`w-full flex items-center justify-between px-3 py-2 rounded-lg text-left hover:bg-gray-100 transition-colors ${
                  currentFolder === folder.id ? 'bg-blue-50 text-blue-600' : 'text-gray-700'
                }`}
              >
                <div className="flex items-center space-x-3">
                  <folder.icon className="w-5 h-5" />
                  <span>{folder.name}</span>
                </div>
                {folder.count > 0 && (
                  <span className="bg-gray-200 text-gray-600 text-xs rounded-full px-2 py-1">
                    {folder.count}
                  </span>
                )}
              </button>
            ))}
          </nav>
        </div>

        {/* Email List */}
        <div className="w-80 bg-white border-r border-gray-200">
          <div className="p-4 border-b border-gray-200">
            <div className="flex items-center justify-between mb-3">
              <h2 className="font-semibold text-gray-900">Inbox</h2>
              <div className="flex space-x-1">
                <button className="p-1 hover:bg-gray-100 rounded">
                  <Search className="w-4 h-4 text-gray-500" />
                </button>
                <button className="p-1 hover:bg-gray-100 rounded">
                  <Filter className="w-4 h-4 text-gray-500" />
                </button>
              </div>
            </div>
            <input
              type="text"
              placeholder="Search emails..."
              className="w-full px-3 py-2 bg-gray-100 rounded border focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          
          <div className="overflow-y-auto h-full">
            {emails.map((email) => (
              <div
                key={email.id}
                onClick={() => setSelectedEmail(email.id)}
                className={`p-4 border-b border-gray-100 cursor-pointer hover:bg-gray-50 transition-colors ${
                  selectedEmail === email.id ? 'bg-blue-50 border-blue-200' : ''
                } ${!email.read ? 'bg-blue-25' : ''}`}
              >
                <div className="flex items-start justify-between mb-2">
                  <div className="flex items-center space-x-2">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center text-white text-sm font-medium ${
                      email.from.includes('Sarah') ? 'bg-purple-500' :
                      email.from.includes('Mike') ? 'bg-green-500' : 'bg-blue-500'
                    }`}>
                      {email.from.charAt(0)}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className={`text-sm truncate ${!email.read ? 'font-semibold text-gray-900' : 'text-gray-700'}`}>
                        {email.from}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-1">
                    {email.starred && <Star className="w-4 h-4 text-yellow-400 fill-current" />}
                    <span className="text-xs text-gray-500">{email.time}</span>
                  </div>
                </div>
                <p className={`text-sm mb-1 ${!email.read ? 'font-medium text-gray-900' : 'text-gray-700'}`}>
                  {email.subject}
                </p>
                <p className="text-xs text-gray-500 line-clamp-2">{email.preview}</p>
                {email.important && (
                  <div className="mt-2">
                    <span className="inline-block bg-red-100 text-red-600 text-xs px-2 py-1 rounded">Important</span>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Email Content */}
        <div className="flex-1 bg-white">
          {selectedEmailData ? (
            <div className="h-full flex flex-col">
              <div className="p-6 border-b border-gray-200">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h1 className="text-xl font-semibold text-gray-900 mb-2">{selectedEmailData.subject}</h1>
                    <div className="flex items-center space-x-4 text-sm text-gray-600">
                      <span>From: {selectedEmailData.fromEmail}</span>
                      <span>{selectedEmailData.time}</span>
                    </div>
                  </div>
                  <div className="flex space-x-2">
                    <button className="p-2 hover:bg-gray-100 rounded">
                      <Star className={`w-4 h-4 ${selectedEmailData.starred ? 'text-yellow-400 fill-current' : 'text-gray-400'}`} />
                    </button>
                    <button className="p-2 hover:bg-gray-100 rounded">
                      <Archive className="w-4 h-4 text-gray-400" />
                    </button>
                    <button className="p-2 hover:bg-gray-100 rounded">
                      <Trash2 className="w-4 h-4 text-gray-400" />
                    </button>
                    <button className="p-2 hover:bg-gray-100 rounded">
                      <MoreHorizontal className="w-4 h-4 text-gray-400" />
                    </button>
                  </div>
                </div>
              </div>
              
              <div className="flex-1 p-6 overflow-y-auto">
                <div className="prose max-w-none">
                  <p>Hi team,</p>
                  <p>I wanted to share the latest metrics for our Q4 marketing campaign. The results have been quite impressive:</p>
                  <ul>
                    <li>Email open rate: 28.5% (up from 22.3% in Q3)</li>
                    <li>Click-through rate: 4.2% (industry average: 2.6%)</li>
                    <li>Conversion rate: 12.8% (exceeding our target of 10%)</li>
                  </ul>
                  <p>The campaign has generated over $150,000 in revenue so far, with ROI at 340%. I think we should consider scaling this approach for Q1 2024.</p>
                  <p>Let me know if you'd like to schedule a meeting to discuss the detailed analytics and next steps.</p>
                  <p>Best regards,<br />Sarah</p>
                </div>
              </div>
              
              <div className="p-4 border-t border-gray-200 bg-gray-50">
                <div className="flex space-x-2">
                  <button className="flex items-center space-x-2 px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 transition-colors">
                    <Reply className="w-4 h-4" />
                    <span>Reply</span>
                  </button>
                  <button className="flex items-center space-x-2 px-4 py-2 border border-gray-300 rounded hover:bg-gray-50 transition-colors">
                    <Forward className="w-4 h-4" />
                    <span>Forward</span>
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <div className="h-full flex items-center justify-center text-gray-500">
              <div className="text-center">
                <Inbox className="w-16 h-16 mx-auto mb-4 text-gray-300" />
                <p className="text-lg">Select an email to read</p>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Compose Modal */}
      {showCompose && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg w-full max-w-2xl max-h-[90vh] flex flex-col">
            <div className="p-4 border-b border-gray-200 flex items-center justify-between">
              <h3 className="text-lg font-semibold">New Message</h3>
              <button
                onClick={() => setShowCompose(false)}
                className="text-gray-400 hover:text-gray-600"
              >
                ×
              </button>
            </div>
            
            <div className="flex-1 p-4 space-y-4">
              <input
                type="email"
                placeholder="To"
                className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <input
                type="text"
                placeholder="Subject"
                className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              
              <div className="border border-gray-300 rounded">
                <div className="p-2 border-b border-gray-200 flex space-x-2">
                  <button className="p-1 hover:bg-gray-100 rounded"><Bold className="w-4 h-4" /></button>
                  <button className="p-1 hover:bg-gray-100 rounded"><Italic className="w-4 h-4" /></button>
                  <button className="p-1 hover:bg-gray-100 rounded"><Underline className="w-4 h-4" /></button>
                  <button className="p-1 hover:bg-gray-100 rounded"><Link className="w-4 h-4" /></button>
                  <button className="p-1 hover:bg-gray-100 rounded"><Paperclip className="w-4 h-4" /></button>
                </div>
                <textarea
                  rows={8}
                  placeholder="Write your message..."
                  className="w-full p-3 resize-none focus:outline-none"
                />
              </div>
            </div>
            
            <div className="p-4 border-t border-gray-200 flex justify-between">
              <button className="flex items-center space-x-2 text-gray-600 hover:text-gray-800">
                <Paperclip className="w-4 h-4" />
                <span>Attach files</span>
              </button>
              <div className="flex space-x-2">
                <button
                  onClick={() => setShowCompose(false)}
                  className="px-4 py-2 border border-gray-300 rounded hover:bg-gray-50 transition-colors"
                >
                  Cancel
                </button>
                <button className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 transition-colors">
                  Send
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default EmailApp;