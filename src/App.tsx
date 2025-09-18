import React, { useState, useEffect } from 'react';
import LoginPage from './components/auth/LoginPage';
import TeacherDashboard from './components/teacher/TeacherDashboard';
import StudentPortal from './components/student/StudentPortal';
import AdminDashboard from './components/admin/AdminDashboard';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { DataProvider } from './contexts/DataContext';

function AppContent() {
  const { user, logout } = useAuth();

  const renderDashboard = () => {
    if (!user) return <LoginPage />;
    
    switch (user.role) {
      case 'teacher':
        return <TeacherDashboard />;
      case 'student':
        return <StudentPortal />;
      case 'admin':
        return <AdminDashboard />;
      default:
        return <LoginPage />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {renderDashboard()}
    </div>
  );
}

function App() {
  return (
    <AuthProvider>
      <DataProvider>
        <AppContent />
      </DataProvider>
    </AuthProvider>
  );
}

export default App;