import React, { useState } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { useData } from '../../contexts/DataContext';
import Header from '../shared/Header';
import SessionControl from './SessionControl';
import DropBoxes from './DropBoxes';
import GeofenceMap from './GeofenceMap';
import AttendanceOverview from './AttendanceOverview';
import { Users, MapPin, Clock, BookOpen } from 'lucide-react';

const TeacherDashboard: React.FC = () => {
  const { user } = useAuth();
  const { sessions } = useData();
  const [activeView, setActiveView] = useState<'overview' | 'session' | 'map' | 'attendance'>('overview');

  const activeSession = sessions.find(s => s.isActive && s.teacherId === user?.id);

  const stats = [
    {
      title: 'Active Session',
      value: activeSession ? 'In Progress' : 'None',
      icon: Clock,
      color: activeSession ? 'text-green-600 bg-green-50' : 'text-gray-600 bg-gray-50'
    },
    {
      title: 'Total Students',
      value: activeSession?.students.length.toString() || '0',
      icon: Users,
      color: 'text-blue-600 bg-blue-50'
    },
    {
      title: 'Present',
      value: activeSession?.students.filter(s => s.status === 'present').length.toString() || '0',
      icon: Users,
      color: 'text-green-600 bg-green-50'
    },
    {
      title: 'Late/Absent',
      value: activeSession?.students.filter(s => s.status !== 'present').length.toString() || '0',
      icon: Users,
      color: 'text-red-600 bg-red-50'
    }
  ];

  const navigationItems = [
    { id: 'overview', label: 'Overview', icon: BookOpen },
    { id: 'session', label: 'Session Control', icon: Clock },
    { id: 'map', label: 'Geo-fence Map', icon: MapPin },
    { id: 'attendance', label: 'Attendance', icon: Users }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">
            Welcome, {user?.name}
          </h1>
          <p className="mt-2 text-gray-600">Manage your class sessions and monitor attendance in real-time</p>
        </div>

        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => (
            <div key={index} className="bg-white p-6 rounded-lg shadow-sm border">
              <div className="flex items-center">
                <div className={`p-2 rounded-lg ${stat.color}`}>
                  <stat.icon className="h-6 w-6" />
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">{stat.title}</p>
                  <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                </div>
              </div>
            </div>
          ))}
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
            {activeView === 'overview' && (
              <div className="space-y-6">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  <SessionControl />
                  {activeSession && <DropBoxes session={activeSession} />}
                </div>
                {activeSession && (
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <h3 className="text-lg font-semibold mb-4">Current Session Overview</h3>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-center">
                      <div className="bg-green-50 p-4 rounded-lg border border-green-200">
                        <p className="text-2xl font-bold text-green-600">
                          {activeSession.students.filter(s => s.status === 'present').length}
                        </p>
                        <p className="text-sm text-green-700">Present</p>
                      </div>
                      <div className="bg-yellow-50 p-4 rounded-lg border border-yellow-200">
                        <p className="text-2xl font-bold text-yellow-600">
                          {activeSession.students.filter(s => s.status === 'late').length}
                        </p>
                        <p className="text-sm text-yellow-700">Late</p>
                      </div>
                      <div className="bg-red-50 p-4 rounded-lg border border-red-200">
                        <p className="text-2xl font-bold text-red-600">
                          {activeSession.students.filter(s => s.status === 'outside').length}
                        </p>
                        <p className="text-sm text-red-700">Absent</p>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            )}

            {activeView === 'session' && <SessionControl />}
            
            {activeView === 'map' && (
              <div>
                <h3 className="text-xl font-semibold mb-4">Geo-fence Monitoring</h3>
                <GeofenceMap />
              </div>
            )}

            {activeView === 'attendance' && (
              <div>
                <h3 className="text-xl font-semibold mb-4">Attendance Management</h3>
                <AttendanceOverview />
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default TeacherDashboard;