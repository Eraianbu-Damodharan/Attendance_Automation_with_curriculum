import React, { useState } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import Header from '../shared/Header';
import AnalyticsOverview from './AnalyticsOverview';
import ReportsManagement from './ReportsManagement';
import StudentAnalytics from './StudentAnalytics';
import { BarChart3, FileText, Users, TrendingUp } from 'lucide-react';

const AdminDashboard: React.FC = () => {
  const { user } = useAuth();
  const [activeView, setActiveView] = useState<'analytics' | 'reports' | 'students' | 'trends'>('analytics');

  const navigationItems = [
    { id: 'analytics', label: 'Analytics', icon: BarChart3 },
    { id: 'reports', label: 'Reports', icon: FileText },
    { id: 'students', label: 'Students', icon: Users },
    { id: 'trends', label: 'Trends', icon: TrendingUp }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">
            Admin Dashboard
          </h1>
          <p className="mt-2 text-gray-600">Welcome back, {user?.name} - Comprehensive analytics and reporting</p>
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
            {activeView === 'analytics' && <AnalyticsOverview />}
            {activeView === 'reports' && <ReportsManagement />}
            {activeView === 'students' && <StudentAnalytics />}
            {activeView === 'trends' && (
              <div className="bg-gray-50 p-8 rounded-lg text-center">
                <TrendingUp className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">Trend Analysis</h3>
                <p className="text-gray-600">Advanced trend analysis and predictive insights coming soon.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;