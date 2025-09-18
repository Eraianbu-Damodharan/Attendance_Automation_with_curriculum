import React, { useState } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { useData } from '../../contexts/DataContext';
import Header from '../shared/Header';
import AttendanceHistory from './AttendanceHistory';
import TaskSubmission from './TaskSubmission';
import StudentDashboard from './StudentDashboard';
import { User, Calendar, BookOpen, Presentation as PresentationChart } from 'lucide-react';

const StudentPortal: React.FC = () => {
  const { user } = useAuth();
  const [activeView, setActiveView] = useState<'dashboard' | 'attendance' | 'tasks' | 'profile'>('dashboard');

  const navigationItems = [
    { id: 'dashboard', label: 'Dashboard', icon: PresentationChart },
    { id: 'attendance', label: 'Attendance', icon: Calendar },
    { id: 'tasks', label: 'Tasks', icon: BookOpen },
    { id: 'profile', label: 'Profile', icon: User }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">
            Student Portal
          </h1>
          <p className="mt-2 text-gray-600">Welcome back, {user?.name}</p>
        </div>

        {/* Navigation */}
        <div className="bg-white rounded-lg shadow-sm border mb-8">
          <div className="border-b border-gray-200">
            <nav className="-mb-px flex space-x-8 px-6">
              {navigationItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => setActiveView(item.id as any)}
                  className={`py-4 px-1 border-b-2 font-medium text-sm flex items-center space-x-2 transition-colors duration-200 ${
                    activeView === item.id
                      ? 'border-blue-500 text-blue-600'
                      : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                  }`}
                >
                  <item.icon className="h-5 w-5" />
                  <span>{item.label}</span>
                </button>
              ))}
            </nav>
          </div>

          <div className="p-6">
            {activeView === 'dashboard' && <StudentDashboard />}
            {activeView === 'attendance' && <AttendanceHistory />}
            {activeView === 'tasks' && <TaskSubmission />}
            {activeView === 'profile' && (
              <div className="bg-gray-50 p-8 rounded-lg text-center">
                <User className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">Profile Management</h3>
                <p className="text-gray-600">Profile settings and personal information management coming soon.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default StudentPortal;