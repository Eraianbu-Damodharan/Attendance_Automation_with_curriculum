import React, { createContext, useContext, useState, ReactNode } from 'react';

export interface User {
  id: string;
  name: string;
  role: 'teacher' | 'student' | 'admin';
  department?: string;
  registerNumber?: string;
}

interface AuthContextType {
  user: User | null;
  login: (username: string, password: string) => Promise<boolean>;
  logout: () => void;
  isLoading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Mock user database
const mockUsers = [
  { id: '1', name: 'Dr. Smith', role: 'teacher' as const, department: 'IT' },
  { id: '2', name: 'Prof. Johnson', role: 'teacher' as const, department: 'Non-IT' },
  { id: '3', name: 'John Doe', role: 'student' as const, registerNumber: '2021001', department: 'IT' },
  { id: '4', name: 'Jane Smith', role: 'student' as const, registerNumber: '2021002', department: 'IT' },
  { id: '5', name: 'Admin User', role: 'admin' as const, department: 'IT' },
];

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const login = async (username: string, password: string): Promise<boolean> => {
    setIsLoading(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    let foundUser = null;
    
    // Teacher login (name + common password)
    if (password === '4455@asdf') {
      foundUser = mockUsers.find(u => u.role === 'teacher' && u.name.toLowerCase().includes(username.toLowerCase()));
    }
    
    // Student login (register number + DOB)
    if (!foundUser && password.includes('/')) {
      foundUser = mockUsers.find(u => u.role === 'student' && u.registerNumber === username);
    }
    
    // Admin login (name + admin password)
    if (!foundUser && password === 'admin123') {
      foundUser = mockUsers.find(u => u.role === 'admin' && u.name.toLowerCase().includes(username.toLowerCase()));
    }
    
    setIsLoading(false);
    
    if (foundUser) {
      setUser(foundUser);
      return true;
    }
    
    return false;
  };

  const logout = () => {
    setUser(null);
  };

  const value = {
    user,
    login,
    logout,
    isLoading
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};