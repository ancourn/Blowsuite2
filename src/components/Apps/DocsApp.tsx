import React, { useState } from 'react';
import Header from '../Common/Header';
import { Bold, Italic, Underline, AlignLeft, AlignCenter, AlignRight, List, ListOrdered, Quote, Link, Image, Table, Undo, Redo, Save, Share, Download, Printer as Print, FileText, Users } from 'lucide-react';

const DocsApp: React.FC = () => {
  const [documentTitle, setDocumentTitle] = useState('Untitled Document');
  const [showShareModal, setShowShareModal] = useState(false);
  const [fontSize, setFontSize] = useState('14');
  const [fontFamily, setFontFamily] = useState('Arial');

  const fontSizes = ['10', '12', '14', '16', '18', '20', '24', '28', '32', '36'];
  const fontFamilies = ['Arial', 'Times New Roman', 'Helvetica', 'Georgia', 'Calibri', 'Verdana'];

  const collaborators = [
    { name: 'Sarah Johnson', email: 'sarah@company.com', color: 'bg-purple-500' },
    { name: 'Mike Chen', email: 'mike@company.com', color: 'bg-green-500' },
    { name: 'Emma Wilson', email: 'emma@company.com', color: 'bg-blue-500' },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      {/* Document Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-6xl mx-auto px-4 py-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <FileText className="w-6 h-6 text-blue-500" />
                <input
                  type="text"
                  value={documentTitle}
                  onChange={(e) => setDocumentTitle(e.target.value)}
                  className="text-lg font-medium text-gray-900 bg-transparent border-none outline-none focus:bg-white focus:shadow-sm focus:border focus:border-gray-300 rounded px-2 py-1"
                />
              </div>
              <div className="text-sm text-gray-500">
                Saved 2 minutes ago
              </div>
            </div>
            
            <div className="flex items-center space-x-3">
              {/* Collaborators */}
              <div className="flex items-center space-x-1">
                {collaborators.map((collab, index) => (
                  <div
                    key={index}
                    title={collab.name}
                    className={`w-8 h-8 ${collab.color} rounded-full flex items-center justify-center text-white text-sm font-medium`}
                  >
                    {collab.name.charAt(0)}
                  </div>
                ))}
                <button className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center text-gray-600 hover:bg-gray-300 transition-colors">
                  <Users className="w-4 h-4" />
                </button>
              </div>
              
              <button
                onClick={() => setShowShareModal(true)}
                className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 transition-colors flex items-center space-x-2"
              >
                <Share className="w-4 h-4" />
                <span>Share</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Toolbar */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-6xl mx-auto px-4 py-2">
          <div className="flex items-center space-x-4">
            {/* File Operations */}
            <div className="flex items-center space-x-1 border-r border-gray-200 pr-4">
              <button className="p-2 hover:bg-gray-100 rounded" title="Undo">
                <Undo className="w-4 h-4 text-gray-600" />
              </button>
              <button className="p-2 hover:bg-gray-100 rounded" title="Redo">
                <Redo className="w-4 h-4 text-gray-600" />
              </button>
              <button className="p-2 hover:bg-gray-100 rounded" title="Save">
                <Save className="w-4 h-4 text-gray-600" />
              </button>
              <button className="p-2 hover:bg-gray-100 rounded" title="Print">
                <Print className="w-4 h-4 text-gray-600" />
              </button>
            </div>

            {/* Font Controls */}
            <div className="flex items-center space-x-2 border-r border-gray-200 pr-4">
              <select
                value={fontFamily}
                onChange={(e) => setFontFamily(e.target.value)}
                className="px-3 py-1 border border-gray-300 rounded text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                {fontFamilies.map(font => (
                  <option key={font} value={font}>{font}</option>
                ))}
              </select>
              <select
                value={fontSize}
                onChange={(e) => setFontSize(e.target.value)}
                className="px-2 py-1 border border-gray-300 rounded text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 w-16"
              >
                {fontSizes.map(size => (
                  <option key={size} value={size}>{size}</option>
                ))}
              </select>
            </div>

            {/* Text Formatting */}
            <div className="flex items-center space-x-1 border-r border-gray-200 pr-4">
              <button className="p-2 hover:bg-gray-100 rounded" title="Bold">
                <Bold className="w-4 h-4 text-gray-600" />
              </button>
              <button className="p-2 hover:bg-gray-100 rounded" title="Italic">
                <Italic className="w-4 h-4 text-gray-600" />
              </button>
              <button className="p-2 hover:bg-gray-100 rounded" title="Underline">
                <Underline className="w-4 h-4 text-gray-600" />
              </button>
            </div>

            {/* Alignment */}
            <div className="flex items-center space-x-1 border-r border-gray-200 pr-4">
              <button className="p-2 hover:bg-gray-100 rounded" title="Align Left">
                <AlignLeft className="w-4 h-4 text-gray-600" />
              </button>
              <button className="p-2 hover:bg-gray-100 rounded" title="Align Center">
                <AlignCenter className="w-4 h-4 text-gray-600" />
              </button>
              <button className="p-2 hover:bg-gray-100 rounded" title="Align Right">
                <AlignRight className="w-4 h-4 text-gray-600" />
              </button>
            </div>

            {/* Lists and Elements */}
            <div className="flex items-center space-x-1">
              <button className="p-2 hover:bg-gray-100 rounded" title="Bullet List">
                <List className="w-4 h-4 text-gray-600" />
              </button>
              <button className="p-2 hover:bg-gray-100 rounded" title="Numbered List">
                <ListOrdered className="w-4 h-4 text-gray-600" />
              </button>
              <button className="p-2 hover:bg-gray-100 rounded" title="Quote">
                <Quote className="w-4 h-4 text-gray-600" />
              </button>
              <button className="p-2 hover:bg-gray-100 rounded" title="Insert Link">
                <Link className="w-4 h-4 text-gray-600" />
              </button>
              <button className="p-2 hover:bg-gray-100 rounded" title="Insert Image">
                <Image className="w-4 h-4 text-gray-600" />
              </button>
              <button className="p-2 hover:bg-gray-100 rounded" title="Insert Table">
                <Table className="w-4 h-4 text-gray-600" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Document Editor */}
      <div className="max-w-4xl mx-auto px-4 py-8">
        <div className="bg-white shadow-lg min-h-[800px]" style={{ aspectRatio: '8.5/11' }}>
          <div 
            className="p-16 h-full focus:outline-none"
            contentEditable
            suppressContentEditableWarning
            style={{ 
              fontFamily: fontFamily, 
              fontSize: fontSize + 'px',
              lineHeight: '1.6'
            }}
          >
            <h1 className="text-3xl font-bold mb-6 text-gray-900">Welcome to WorkDocs</h1>
            
            <p className="mb-4 text-gray-800">
              This is your collaborative document editor with real-time collaboration features. 
              Start typing to create your document, or use the toolbar above to format your content.
            </p>
            
            <h2 className="text-xl font-semibold mb-4 text-gray-900">Features:</h2>
            
            <ul className="list-disc list-inside mb-4 space-y-2 text-gray-800">
              <li>Real-time collaborative editing</li>
              <li>Rich text formatting options</li>
              <li>Insert images, tables, and links</li>
              <li>Auto-save functionality</li>
              <li>Share with team members</li>
              <li>Version history and comments</li>
            </ul>
            
            <p className="mb-4 text-gray-800">
              You can see other collaborators working on this document in real-time. 
              Their cursors and selections will appear in different colors.
            </p>
            
            <blockquote className="border-l-4 border-blue-500 pl-4 italic text-gray-700 mb-4">
              "Collaboration is the key to innovation and success in modern business."
            </blockquote>
            
            <p className="text-gray-800">
              Start creating amazing documents with your team!
            </p>
          </div>
        </div>
      </div>

      {/* Share Modal */}
      {showShareModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg w-full max-w-md">
            <div className="p-6 border-b border-gray-200">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold">Share Document</h3>
                <button
                  onClick={() => setShowShareModal(false)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  ×
                </button>
              </div>
            </div>
            
            <div className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Share with people
                </label>
                <input
                  type="email"
                  placeholder="Enter email addresses"
                  className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Access level
                </label>
                <select className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500">
                  <option>Can edit</option>
                  <option>Can comment</option>
                  <option>Can view</option>
                </select>
              </div>
              
              <div className="border-t pt-4">
                <p className="text-sm font-medium text-gray-700 mb-2">Current collaborators:</p>
                <div className="space-y-2">
                  {collaborators.map((collab, index) => (
                    <div key={index} className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <div className={`w-6 h-6 ${collab.color} rounded-full flex items-center justify-center text-white text-xs`}>
                          {collab.name.charAt(0)}
                        </div>
                        <div>
                          <p className="text-sm font-medium">{collab.name}</p>
                          <p className="text-xs text-gray-500">{collab.email}</p>
                        </div>
                      </div>
                      <span className="text-sm text-gray-500">Editor</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            
            <div className="p-6 border-t border-gray-200 flex justify-end space-x-2">
              <button
                onClick={() => setShowShareModal(false)}
                className="px-4 py-2 border border-gray-300 rounded hover:bg-gray-50 transition-colors"
              >
                Cancel
              </button>
              <button className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 transition-colors">
                Share
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default DocsApp;