import React, { useState } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { GraduationCap, MapPin, Users, Loader2 } from 'lucide-react';

const LoginPage: React.FC = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [userType, setUserType] = useState<'teacher' | 'student' | 'admin'>('teacher');
  const [error, setError] = useState('');
  
  const { login, isLoading } = useAuth();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    
    const success = await login(username, password);
    if (!success) {
      setError('Invalid credentials. Please try again.');
    }
  };

  const fillDemoCredentials = (type: 'teacher' | 'student' | 'admin') => {
    switch (type) {
      case 'teacher':
        setUsername('Dr. Smith');
        setPassword('4455@asdf');
        break;
      case 'student':
        setUsername('2021001');
        setPassword('01/01/2000');
        break;
      case 'admin':
        setUsername('Admin User');
        setPassword('admin123');
        break;
    }
    setUserType(type);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 flex items-center justify-center p-4">
      <div className="max-w-md w-full space-y-8">
        {/* Header */}
        <div className="text-center">
          <div className="flex justify-center">
            <div className="bg-blue-600 p-3 rounded-full">
              <GraduationCap className="h-8 w-8 text-white" />
            </div>
          </div>
          <h2 className="mt-6 text-3xl font-bold text-gray-900">Smart Attendance System</h2>
          <p className="mt-2 text-sm text-gray-600">Geo-fencing • Drop Box • Smart Curriculum</p>
        </div>

        {/* Features Preview */}
        <div className="bg-white p-6 rounded-lg shadow-sm border">
          <div className="grid grid-cols-3 gap-4 text-center">
            <div className="space-y-2">
              <MapPin className="h-8 w-8 text-blue-600 mx-auto" />
              <p className="text-xs text-gray-600">Geo-fencing</p>
            </div>
            <div className="space-y-2">
              <Users className="h-8 w-8 text-green-600 mx-auto" />
              <p className="text-xs text-gray-600">Drop Boxes</p>
            </div>
            <div className="space-y-2">
              <GraduationCap className="h-8 w-8 text-purple-600 mx-auto" />
              <p className="text-xs text-gray-600">Smart Tasks</p>
            </div>
          </div>
        </div>

        {/* Demo Buttons */}
        <div className="bg-white p-6 rounded-lg shadow-lg border">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Demo Access</h3>
          <div className="space-y-3">
            <button
              onClick={() => fillDemoCredentials('teacher')}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded-md transition-colors duration-200 flex items-center justify-center space-x-2"
            >
              <GraduationCap className="h-4 w-4" />
              <span>Teacher Dashboard</span>
            </button>
            <button
              onClick={() => fillDemoCredentials('student')}
              className="w-full bg-green-600 hover:bg-green-700 text-white py-2 px-4 rounded-md transition-colors duration-200 flex items-center justify-center space-x-2"
            >
              <Users className="h-4 w-4" />
              <span>Student Portal</span>
            </button>
            <button
              onClick={() => fillDemoCredentials('admin')}
              className="w-full bg-purple-600 hover:bg-purple-700 text-white py-2 px-4 rounded-md transition-colors duration-200 flex items-center justify-center space-x-2"
            >
              <MapPin className="h-4 w-4" />
              <span>Admin Dashboard</span>
            </button>
          </div>
        </div>

        {/* Login Form */}
        <form className="bg-white p-8 rounded-lg shadow-lg border" onSubmit={handleSubmit}>
          <div className="space-y-6">
            <div>
              <label htmlFor="username" className="block text-sm font-medium text-gray-700">
                {userType === 'student' ? 'Register Number' : 'Username'}
              </label>
              <input
                id="username"
                name="username"
                type="text"
                required
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                placeholder={userType === 'student' ? 'Enter register number' : 'Enter username'}
              />
            </div>

            <div>
              <label htmlFor="password" className="block text-sm font-medium text-gray-700">
                {userType === 'student' ? 'Date of Birth' : 'Password'}
              </label>
              <input
                id="password"
                name="password"
                type={userType === 'student' ? 'text' : 'password'}
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                placeholder={userType === 'student' ? 'DD/MM/YYYY' : 'Enter password'}
              />
            </div>

            {error && (
              <div className="text-red-600 text-sm text-center bg-red-50 p-2 rounded">
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={isLoading}
              className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed transition-colors duration-200"
            >
              {isLoading ? (
                <>
                  <Loader2 className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" />
                  Signing in...
                </>
              ) : (
                'Sign In'
              )}
            </button>
          </div>
        </form>

        {/* Credentials Help */}
        <div className="bg-gray-50 p-4 rounded-lg text-xs text-gray-600">
          <p className="font-medium mb-2">Demo Credentials:</p>
          <div className="space-y-1">
            <p><strong>Teacher:</strong> Any teacher name + password: 4455@asdf</p>
            <p><strong>Student:</strong> Register: 2021001 + DOB: 01/01/2000</p>
            <p><strong>Admin:</strong> Admin User + password: admin123</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;