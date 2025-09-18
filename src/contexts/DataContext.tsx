import React, { createContext, useContext, useState, ReactNode } from 'react';

export interface Student {
  id: string;
  name: string;
  registerNumber: string;
  department: string;
  location: { lat: number; lng: number } | null;
  status: 'outside' | 'present' | 'late';
  attendanceHistory: AttendanceRecord[];
}

export interface AttendanceRecord {
  id: string;
  date: string;
  subject: string;
  status: 'present' | 'late' | 'absent';
  timestamp: string;
}

export interface Session {
  id: string;
  teacherId: string;
  subject: string;
  startTime: string;
  endTime?: string;
  isActive: boolean;
  students: Student[];
}

export interface Task {
  id: string;
  title: string;
  description: string;
  department: 'IT' | 'Non-IT';
  type: 'coding' | 'research' | 'aptitude' | 'technical';
  dueTime: string;
  points: number;
}

export interface TaskSubmission {
  id: string;
  taskId: string;
  studentId: string;
  content: string;
  submittedAt: string;
  points: number;
}

interface DataContextType {
  sessions: Session[];
  tasks: Task[];
  submissions: TaskSubmission[];
  students: Student[];
  createSession: (teacherId: string, subject: string) => string;
  endSession: (sessionId: string) => void;
  updateStudentStatus: (sessionId: string, studentId: string, status: 'outside' | 'present' | 'late') => void;
  submitTask: (taskId: string, studentId: string, content: string) => void;
  getCurrentTasks: (department: string) => Task[];
}

const DataContext = createContext<DataContextType | undefined>(undefined);

// Mock data
const mockStudents: Student[] = [
  {
    id: '3',
    name: 'John Doe',
    registerNumber: '2021001',
    department: 'IT',
    location: { lat: 40.7128, lng: -74.0060 },
    status: 'outside',
    attendanceHistory: []
  },
  {
    id: '4',
    name: 'Jane Smith',
    registerNumber: '2021002',
    department: 'IT',
    location: null,
    status: 'outside',
    attendanceHistory: []
  },
  {
    id: '6',
    name: 'Mike Johnson',
    registerNumber: '2021003',
    department: 'IT',
    location: { lat: 40.7130, lng: -74.0058 },
    status: 'outside',
    attendanceHistory: []
  },
  {
    id: '7',
    name: 'Sarah Wilson',
    registerNumber: '2021004',
    department: 'Non-IT',
    location: { lat: 40.7125, lng: -74.0062 },
    status: 'outside',
    attendanceHistory: []
  }
];

const mockTasks: Task[] = [
  {
    id: '1',
    title: 'JavaScript Algorithm Practice',
    description: 'Solve 3 coding problems focusing on arrays and loops',
    department: 'IT',
    type: 'coding',
    dueTime: '14:30',
    points: 10
  },
  {
    id: '2',
    title: 'Database Design Case Study',
    description: 'Design a simple database schema for a library management system',
    department: 'IT',
    type: 'technical',
    dueTime: '15:00',
    points: 15
  },
  {
    id: '3',
    title: 'Market Research Assignment',
    description: 'Analyze current market trends in renewable energy sector',
    department: 'Non-IT',
    type: 'research',
    dueTime: '14:45',
    points: 12
  },
  {
    id: '4',
    title: 'Quantitative Aptitude Practice',
    description: 'Complete 20 problems on percentages and profit & loss',
    department: 'Non-IT',
    type: 'aptitude',
    dueTime: '15:15',
    points: 8
  }
];

export const DataProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [sessions, setSessions] = useState<Session[]>([]);
  const [tasks] = useState<Task[]>(mockTasks);
  const [submissions, setSubmissions] = useState<TaskSubmission[]>([]);
  const [students] = useState<Student[]>(mockStudents);

  const createSession = (teacherId: string, subject: string): string => {
    const newSession: Session = {
      id: Date.now().toString(),
      teacherId,
      subject,
      startTime: new Date().toLocaleTimeString(),
      isActive: true,
      students: students.map(s => ({ ...s, status: 'outside' }))
    };
    
    setSessions(prev => [...prev, newSession]);
    
    // Simulate some students arriving
    setTimeout(() => {
      const sessionIndex = sessions.length;
      setSessions(prev => prev.map((session, index) => {
        if (index === sessionIndex) {
          return {
            ...session,
            students: session.students.map((student, studentIndex) => {
              if (studentIndex < 2) {
                return { ...student, status: 'present' as const };
              } else if (studentIndex === 2) {
                return { ...student, status: 'late' as const };
              }
              return student;
            })
          };
        }
        return session;
      }));
    }, 3000);
    
    return newSession.id;
  };

  const endSession = (sessionId: string) => {
    setSessions(prev => prev.map(session => 
      session.id === sessionId 
        ? { ...session, isActive: false, endTime: new Date().toLocaleTimeString() }
        : session
    ));
  };

  const updateStudentStatus = (sessionId: string, studentId: string, status: 'outside' | 'present' | 'late') => {
    setSessions(prev => prev.map(session => 
      session.id === sessionId 
        ? {
            ...session,
            students: session.students.map(student =>
              student.id === studentId ? { ...student, status } : student
            )
          }
        : session
    ));
  };

  const submitTask = (taskId: string, studentId: string, content: string) => {
    const task = tasks.find(t => t.id === taskId);
    if (!task) return;

    const submission: TaskSubmission = {
      id: Date.now().toString(),
      taskId,
      studentId,
      content,
      submittedAt: new Date().toISOString(),
      points: task.points
    };

    setSubmissions(prev => [...prev, submission]);
  };

  const getCurrentTasks = (department: string): Task[] => {
    return tasks.filter(task => task.department === department || task.department === 'IT');
  };

  const value = {
    sessions,
    tasks,
    submissions,
    students,
    createSession,
    endSession,
    updateStudentStatus,
    submitTask,
    getCurrentTasks
  };

  return <DataContext.Provider value={value}>{children}</DataContext.Provider>;
};

export const useData = () => {
  const context = useContext(DataContext);
  if (context === undefined) {
    throw new Error('useData must be used within a DataProvider');
  }
  return context;
};