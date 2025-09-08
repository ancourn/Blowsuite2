import React, { useState } from 'react';
import Header from '../Common/Header';
import { 
  Video, VideoOff, Mic, MicOff, Phone, PhoneOff, 
  Monitor, Users, MessageSquare, Settings, 
  Grid3x3, Maximize, Hand, MoreHorizontal,
  Calendar, Copy, Link, Mail, Share
} from 'lucide-react';

const MeetApp: React.FC = () => {
  const [isVideoOn, setIsVideoOn] = useState(true);
  const [isAudioOn, setIsAudioOn] = useState(true);
  const [isScreenSharing, setIsScreenSharing] = useState(false);
  const [showChat, setShowChat] = useState(false);
  const [showParticipants, setShowParticipants] = useState(false);
  const [meetingJoined, setMeetingJoined] = useState(false);

  const participants = [
    { id: 1, name: 'You', isHost: true, videoOn: true, audioOn: true },
    { id: 2, name: 'Sarah Johnson', isHost: false, videoOn: true, audioOn: true },
    { id: 3, name: 'Mike Chen', isHost: false, videoOn: false, audioOn: true },
    { id: 4, name: 'Emma Wilson', isHost: false, videoOn: true, audioOn: false },
  ];

  const chatMessages = [
    { id: 1, sender: 'Sarah Johnson', message: 'Good morning everyone!', time: '9:01 AM' },
    { id: 2, sender: 'Mike Chen', message: 'Can you share the presentation?', time: '9:03 AM' },
    { id: 3, sender: 'You', message: 'Sure, sharing now', time: '9:04 AM' },
  ];

  if (!meetingJoined) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Header />
        
        <div className="flex items-center justify-center min-h-[calc(100vh-64px)]">
          <div className="max-w-4xl w-full mx-4">
            <div className="bg-white rounded-lg shadow-lg overflow-hidden">
              <div className="p-8 text-center">
                <Video className="w-16 h-16 text-blue-500 mx-auto mb-4" />
                <h1 className="text-2xl font-bold text-gray-900 mb-2">WorkMeet</h1>
                <p className="text-gray-600 mb-8">Premium video conferencing for your team</p>
                
                <div className="grid md:grid-cols-2 gap-8 mb-8">
                  {/* Start Meeting */}
                  <div className="text-center">
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">Start a Meeting</h3>
                    <button
                      onClick={() => setMeetingJoined(true)}
                      className="w-full bg-blue-500 text-white px-6 py-3 rounded-lg hover:bg-blue-600 transition-colors flex items-center justify-center space-x-2"
                    >
                      <Video className="w-5 h-5" />
                      <span>Start Instant Meeting</span>
                    </button>
                    <div className="mt-4 space-y-2">
                      <button className="w-full border border-gray-300 px-6 py-2 rounded text-gray-700 hover:bg-gray-50 transition-colors flex items-center justify-center space-x-2">
                        <Calendar className="w-4 h-4" />
                        <span>Schedule Meeting</span>
                      </button>
                    </div>
                  </div>
                  
                  {/* Join Meeting */}
                  <div className="text-center">
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">Join a Meeting</h3>
                    <div className="space-y-3">
                      <input
                        type="text"
                        placeholder="Enter meeting ID or link"
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                      <button
                        onClick={() => setMeetingJoined(true)}
                        className="w-full bg-green-500 text-white px-6 py-3 rounded-lg hover:bg-green-600 transition-colors"
                      >
                        Join Meeting
                      </button>
                    </div>
                  </div>
                </div>
                
                {/* Recent Meetings */}
                <div className="border-t pt-8">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent Meetings</h3>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:bg-gray-50">
                      <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                          <Users className="w-5 h-5 text-blue-600" />
                        </div>
                        <div className="text-left">
                          <p className="font-medium text-gray-900">Weekly Team Standup</p>
                          <p className="text-sm text-gray-500">Yesterday, 9:00 AM</p>
                        </div>
                      </div>
                      <button className="text-blue-500 hover:text-blue-600">
                        <Copy className="w-4 h-4" />
                      </button>
                    </div>
                    <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:bg-gray-50">
                      <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                          <Users className="w-5 h-5 text-green-600" />
                        </div>
                        <div className="text-left">
                          <p className="font-medium text-gray-900">Client Presentation</p>
                          <p className="text-sm text-gray-500">Last Monday, 2:00 PM</p>
                        </div>
                      </div>
                      <button className="text-blue-500 hover:text-blue-600">
                        <Copy className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Header />
      
      <div className="h-[calc(100vh-64px)] flex">
        {/* Main Video Area */}
        <div className="flex-1 relative">
          {/* Video Grid */}
          <div className="h-full p-4">
            <div className="h-full grid grid-cols-2 gap-4">
              {participants.map((participant) => (
                <div
                  key={participant.id}
                  className="bg-gray-800 rounded-lg relative overflow-hidden group"
                >
                  {participant.videoOn ? (
                    <div className="w-full h-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
                      <div className="w-20 h-20 bg-white bg-opacity-20 rounded-full flex items-center justify-center">
                        <span className="text-2xl font-semibold">
                          {participant.name.charAt(0)}
                        </span>
                      </div>
                    </div>
                  ) : (
                    <div className="w-full h-full bg-gray-700 flex items-center justify-center">
                      <div className="text-center">
                        <VideoOff className="w-12 h-12 text-gray-400 mx-auto mb-2" />
                        <p className="text-gray-400">Camera is off</p>
                      </div>
                    </div>
                  )}
                  
                  {/* Participant Info */}
                  <div className="absolute bottom-4 left-4 flex items-center space-x-2">
                    <span className="bg-black bg-opacity-50 px-2 py-1 rounded text-sm">
                      {participant.name}
                      {participant.isHost && (
                        <span className="ml-1 text-xs text-yellow-400">(Host)</span>
                      )}
                    </span>
                    {!participant.audioOn && (
                      <MicOff className="w-4 h-4 text-red-400" />
                    )}
                  </div>
                  
                  {/* Controls for self */}
                  {participant.name === 'You' && (
                    <div className="absolute top-4 right-4 flex space-x-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button className="p-2 bg-black bg-opacity-50 rounded-full hover:bg-opacity-70">
                        <Settings className="w-4 h-4" />
                      </button>
                      <button className="p-2 bg-black bg-opacity-50 rounded-full hover:bg-opacity-70">
                        <Maximize className="w-4 h-4" />
                      </button>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
          
          {/* Meeting Info */}
          <div className="absolute top-4 left-4 bg-black bg-opacity-50 px-4 py-2 rounded-lg">
            <p className="text-sm">Meeting ID: 123-456-789</p>
            <p className="text-xs text-gray-300">4 participants</p>
          </div>
          
          {/* Bottom Controls */}
          <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2">
            <div className="flex items-center space-x-4 bg-gray-800 px-6 py-3 rounded-full">
              <button
                onClick={() => setIsAudioOn(!isAudioOn)}
                className={`p-3 rounded-full transition-colors ${
                  isAudioOn ? 'bg-gray-700 hover:bg-gray-600' : 'bg-red-500 hover:bg-red-600'
                }`}
              >
                {isAudioOn ? <Mic className="w-5 h-5" /> : <MicOff className="w-5 h-5" />}
              </button>
              
              <button
                onClick={() => setIsVideoOn(!isVideoOn)}
                className={`p-3 rounded-full transition-colors ${
                  isVideoOn ? 'bg-gray-700 hover:bg-gray-600' : 'bg-red-500 hover:bg-red-600'
                }`}
              >
                {isVideoOn ? <Video className="w-5 h-5" /> : <VideoOff className="w-5 h-5" />}
              </button>
              
              <button
                onClick={() => setIsScreenSharing(!isScreenSharing)}
                className={`p-3 rounded-full transition-colors ${
                  isScreenSharing ? 'bg-blue-500 hover:bg-blue-600' : 'bg-gray-700 hover:bg-gray-600'
                }`}
              >
                <Monitor className="w-5 h-5" />
              </button>
              
              <button
                onClick={() => setShowParticipants(!showParticipants)}
                className="p-3 bg-gray-700 rounded-full hover:bg-gray-600 transition-colors"
              >
                <Users className="w-5 h-5" />
              </button>
              
              <button
                onClick={() => setShowChat(!showChat)}
                className="p-3 bg-gray-700 rounded-full hover:bg-gray-600 transition-colors"
              >
                <MessageSquare className="w-5 h-5" />
              </button>
              
              <button className="p-3 bg-gray-700 rounded-full hover:bg-gray-600 transition-colors">
                <Hand className="w-5 h-5" />
              </button>
              
              <button className="p-3 bg-gray-700 rounded-full hover:bg-gray-600 transition-colors">
                <MoreHorizontal className="w-5 h-5" />
              </button>
              
              <button
                onClick={() => setMeetingJoined(false)}
                className="p-3 bg-red-500 rounded-full hover:bg-red-600 transition-colors"
              >
                <PhoneOff className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
        
        {/* Sidebar */}
        {(showChat || showParticipants) && (
          <div className="w-80 bg-gray-800 border-l border-gray-700">
            {showParticipants && (
              <div className="p-4 border-b border-gray-700">
                <h3 className="font-semibold mb-4">Participants ({participants.length})</h3>
                <div className="space-y-3">
                  {participants.map((participant) => (
                    <div key={participant.id} className="flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center text-sm">
                          {participant.name.charAt(0)}
                        </div>
                        <div>
                          <p className="text-sm font-medium">{participant.name}</p>
                          {participant.isHost && (
                            <p className="text-xs text-yellow-400">Host</p>
                          )}
                        </div>
                      </div>
                      <div className="flex items-center space-x-1">
                        {!participant.audioOn && (
                          <MicOff className="w-4 h-4 text-red-400" />
                        )}
                        {!participant.videoOn && (
                          <VideoOff className="w-4 h-4 text-gray-400" />
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
            
            {showChat && (
              <div className="flex flex-col h-full">
                <div className="p-4 border-b border-gray-700">
                  <h3 className="font-semibold">Chat</h3>
                </div>
                
                <div className="flex-1 p-4 overflow-y-auto">
                  <div className="space-y-4">
                    {chatMessages.map((message) => (
                      <div key={message.id} className="space-y-1">
                        <div className="flex items-center space-x-2">
                          <span className="text-sm font-medium">{message.sender}</span>
                          <span className="text-xs text-gray-400">{message.time}</span>
                        </div>
                        <p className="text-sm text-gray-300">{message.message}</p>
                      </div>
                    ))}
                  </div>
                </div>
                
                <div className="p-4 border-t border-gray-700">
                  <div className="flex space-x-2">
                    <input
                      type="text"
                      placeholder="Send a message..."
                      className="flex-1 bg-gray-700 border border-gray-600 rounded px-3 py-2 text-sm focus:outline-none focus:border-blue-500"
                    />
                    <button className="bg-blue-500 px-4 py-2 rounded text-sm hover:bg-blue-600 transition-colors">
                      Send
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default MeetApp;