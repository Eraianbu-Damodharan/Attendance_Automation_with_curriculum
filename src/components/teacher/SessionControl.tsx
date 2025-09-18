import React, { useState } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { useData } from '../../contexts/DataContext';
import { Play, Square, Clock, BookOpen, Users } from 'lucide-react';

const SessionControl: React.FC = () => {
  const { user } = useAuth();
  const { sessions, createSession, endSession } = useData();
  const [subject, setSubject] = useState('');
  const [showStartForm, setShowStartForm] = useState(false);

  const activeSession = sessions.find(s => s.isActive && s.teacherId === user?.id);

  const subjects = [
    'Data Structures',
    'Database Management',
    'Web Development',
    'Operating Systems',
    'Computer Networks',
    'Software Engineering',
    'Machine Learning',
    'Mobile Development'
  ];

  const handleStartSession = () => {
    if (subject && user) {
      createSession(user.id, subject);
      setSubject('');
      setShowStartForm(false);
    }
  };

  const handleEndSession = () => {
    if (activeSession) {
      endSession(activeSession.id);
    }
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow-sm border">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-semibold text-gray-900 flex items-center space-x-2">
          <Clock className="h-6 w-6 text-blue-600" />
          <span>Session Control</span>
        </h2>
      </div>

      {!activeSession ? (
        <div className="space-y-4">
          {!showStartForm ? (
            <div className="text-center py-8">
              <div className="bg-gray-50 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Play className="h-8 w-8 text-gray-400" />
              </div>
              <h3 className="text-lg font-medium text-gray-900 mb-2">No Active Session</h3>
              <p className="text-gray-600 mb-4">Start a new class session to begin tracking attendance</p>
              <button
                onClick={() => setShowStartForm(true)}
                className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-medium transition-colors duration-200 flex items-center space-x-2 mx-auto"
              >
                <Play className="h-5 w-5" />
                <span>Start New Session</span>
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              <h3 className="text-lg font-medium text-gray-900">Start New Session</h3>
              
              <div>
                <label htmlFor="subject" className="block text-sm font-medium text-gray-700 mb-2">
                  Select Subject
                </label>
                <select
                  id="subject"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                >
                  <option value="">Choose a subject...</option>
                  {subjects.map((sub) => (
                    <option key={sub} value={sub}>{sub}</option>
                  ))}
                </select>
              </div>

              <div className="flex space-x-3">
                <button
                  onClick={handleStartSession}
                  disabled={!subject}
                  className="flex-1 bg-green-600 hover:bg-green-700 disabled:bg-gray-400 text-white px-4 py-2 rounded-lg font-medium transition-colors duration-200 flex items-center justify-center space-x-2"
                >
                  <Play className="h-5 w-5" />
                  <span>Start Session</span>
                </button>
                
                <button
                  onClick={() => setShowStartForm(false)}
                  className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg font-medium hover:bg-gray-50 transition-colors duration-200"
                >
                  Cancel
                </button>
              </div>
            </div>
          )}
        </div>
      ) : (
        <div className="space-y-6">
          <div className="bg-green-50 border border-green-200 rounded-lg p-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-lg font-medium text-green-900 flex items-center space-x-2">
                  <BookOpen className="h-5 w-5" />
                  <span>{activeSession.subject}</span>
                </h3>
                <p className="text-green-700 text-sm mt-1">
                  Started at {activeSession.startTime}
                </p>
              </div>
              <div className="flex items-center space-x-2 text-green-700">
                <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
                <span className="text-sm font-medium">LIVE</span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="text-center p-4 bg-blue-50 rounded-lg border border-blue-200">
              <div className="flex items-center justify-center space-x-2 text-blue-600 mb-2">
                <Users className="h-5 w-5" />
                <span className="font-medium">Total</span>
              </div>
              <p className="text-2xl font-bold text-blue-900">{activeSession.students.length}</p>
            </div>

            <div className="text-center p-4 bg-green-50 rounded-lg border border-green-200">
              <div className="flex items-center justify-center space-x-2 text-green-600 mb-2">
                <Users className="h-5 w-5" />
                <span className="font-medium">Present</span>
              </div>
              <p className="text-2xl font-bold text-green-900">
                {activeSession.students.filter(s => s.status === 'present').length}
              </p>
            </div>

            <div className="text-center p-4 bg-yellow-50 rounded-lg border border-yellow-200">
              <div className="flex items-center justify-center space-x-2 text-yellow-600 mb-2">
                <Users className="h-5 w-5" />
                <span className="font-medium">Late</span>
              </div>
              <p className="text-2xl font-bold text-yellow-900">
                {activeSession.students.filter(s => s.status === 'late').length}
              </p>
            </div>
          </div>

          <button
            onClick={handleEndSession}
            className="w-full bg-red-600 hover:bg-red-700 text-white px-6 py-3 rounded-lg font-medium transition-colors duration-200 flex items-center justify-center space-x-2"
          >
            <Square className="h-5 w-5" />
            <span>End Session</span>
          </button>
        </div>
      )}
    </div>
  );
};

export default SessionControl;