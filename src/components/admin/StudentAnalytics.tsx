import React, { useState } from 'react';
import { useData } from '../../contexts/DataContext';
import { Users, Search, Filter, TrendingUp, TrendingDown, Award, AlertTriangle } from 'lucide-react';

const StudentAnalytics: React.FC = () => {
  const { students, sessions, submissions } = useData();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedDepartment, setSelectedDepartment] = useState<string>('all');
  const [sortBy, setSortBy] = useState<string>('attendance');

  const departments = ['all', 'IT', 'Non-IT'];
  const sortOptions = [
    { id: 'attendance', name: 'Attendance Rate' },
    { id: 'tasks', name: 'Task Performance' },
    { id: 'name', name: 'Name' },
    { id: 'register', name: 'Register Number' }
  ];

  // Generate student analytics data
  const getStudentAnalytics = () => {
    return students.map(student => {
      // Mock attendance calculation
      const studentSessions = sessions.filter(session => 
        session.students.some(s => s.id === student.id)
      );
      
      const presentSessions = studentSessions.filter(session =>
        session.students.find(s => s.id === student.id)?.status === 'present'
      ).length;
      
      const lateSessions = studentSessions.filter(session =>
        session.students.find(s => s.id === student.id)?.status === 'late'
      ).length;

      const attendanceRate = studentSessions.length > 0 
        ? Math.round((presentSessions / studentSessions.length) * 100) 
        : 0;

      // Task performance
      const studentSubmissions = submissions.filter(sub => sub.studentId === student.id);
      const totalPoints = studentSubmissions.reduce((sum, sub) => sum + sub.points, 0);
      const avgScore = studentSubmissions.length > 0 
        ? Math.round(totalPoints / studentSubmissions.length) 
        : 0;

      // Risk assessment
      let riskLevel = 'low';
      if (attendanceRate < 60 || avgScore < 50) {
        riskLevel = 'high';
      } else if (attendanceRate < 75 || avgScore < 70) {
        riskLevel = 'medium';
      }

      return {
        ...student,
        attendanceRate,
        presentSessions,
        lateSessions,
        absentSessions: studentSessions.length - presentSessions - lateSessions,
        totalSessions: studentSessions.length,
        taskSubmissions: studentSubmissions.length,
        totalPoints,
        avgScore,
        riskLevel
      };
    });
  };

  const studentAnalytics = getStudentAnalytics();

  // Filter and sort students
  const filteredStudents = studentAnalytics
    .filter(student => {
      const matchesSearch = student.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           student.registerNumber.includes(searchTerm);
      const matchesDepartment = selectedDepartment === 'all' || student.department === selectedDepartment;
      return matchesSearch && matchesDepartment;
    })
    .sort((a, b) => {
      switch (sortBy) {
        case 'attendance':
          return b.attendanceRate - a.attendanceRate;
        case 'tasks':
          return b.avgScore - a.avgScore;
        case 'name':
          return a.name.localeCompare(b.name);
        case 'register':
          return a.registerNumber.localeCompare(b.registerNumber);
        default:
          return 0;
      }
    });

  // Calculate summary statistics
  const summaryStats = {
    totalStudents: studentAnalytics.length,
    avgAttendance: Math.round(studentAnalytics.reduce((sum, s) => sum + s.attendanceRate, 0) / studentAnalytics.length),
    highRiskStudents: studentAnalytics.filter(s => s.riskLevel === 'high').length,
    topPerformers: studentAnalytics.filter(s => s.attendanceRate >= 90 && s.avgScore >= 85).length
  };

  const getRiskColor = (level: string) => {
    switch (level) {
      case 'high': return 'bg-red-100 text-red-800 border-red-200';
      case 'medium': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'low': return 'bg-green-100 text-green-800 border-green-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getRiskIcon = (level: string) => {
    switch (level) {
      case 'high': return AlertTriangle;
      case 'medium': return TrendingDown;
      case 'low': return TrendingUp;
      default: return Users;
    }
  };

  return (
    <div className="space-y-6">
      {/* Summary Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white p-6 rounded-lg shadow-sm border">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Total Students</p>
              <p className="text-3xl font-bold text-blue-600">{summaryStats.totalStudents}</p>
            </div>
            <div className="bg-blue-50 p-3 rounded-lg">
              <Users className="h-6 w-6 text-blue-600" />
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-sm border">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Average Attendance</p>
              <p className="text-3xl font-bold text-green-600">{summaryStats.avgAttendance}%</p>
            </div>
            <div className="bg-green-50 p-3 rounded-lg">
              <TrendingUp className="h-6 w-6 text-green-600" />
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-sm border">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">High Risk Students</p>
              <p className="text-3xl font-bold text-red-600">{summaryStats.highRiskStudents}</p>
            </div>
            <div className="bg-red-50 p-3 rounded-lg">
              <AlertTriangle className="h-6 w-6 text-red-600" />
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-sm border">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Top Performers</p>
              <p className="text-3xl font-bold text-purple-600">{summaryStats.topPerformers}</p>
            </div>
            <div className="bg-purple-50 p-3 rounded-lg">
              <Award className="h-6 w-6 text-purple-600" />
            </div>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white p-6 rounded-lg shadow-sm border">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div className="flex items-center space-x-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search students..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 pr-4 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
              />
            </div>

            <select
              value={selectedDepartment}
              onChange={(e) => setSelectedDepartment(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
            >
              {departments.map(dept => (
                <option key={dept} value={dept}>
                  {dept === 'all' ? 'All Departments' : dept}
                </option>
              ))}
            </select>

            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
            >
              {sortOptions.map(option => (
                <option key={option.id} value={option.id}>
                  Sort by {option.name}
                </option>
              ))}
            </select>
          </div>

          <div className="flex items-center space-x-2 text-sm text-gray-600">
            <Filter className="h-4 w-4" />
            <span>Showing {filteredStudents.length} of {studentAnalytics.length} students</span>
          </div>
        </div>
      </div>

      {/* Student List */}
      <div className="bg-white rounded-lg shadow-sm border">
        <div className="px-6 py-4 border-b">
          <h3 className="text-lg font-semibold text-gray-900">Student Performance Analytics</h3>
        </div>
        
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Student
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Department
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Attendance Rate
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Task Performance
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Risk Level
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Sessions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {filteredStudents.map((student) => {
                const RiskIcon = getRiskIcon(student.riskLevel);
                return (
                  <tr key={student.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                          <span className="text-sm font-medium text-blue-600">
                            {student.name.split(' ').map(n => n[0]).join('')}
                          </span>
                        </div>
                        <div className="ml-4">
                          <div className="text-sm font-medium text-gray-900">{student.name}</div>
                          <div className="text-sm text-gray-500">{student.registerNumber}</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                      {student.department}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <div className="text-sm font-medium text-gray-900">{student.attendanceRate}%</div>
                        <div className="ml-2 w-16 bg-gray-200 rounded-full h-2">
                          <div 
                            className={`h-2 rounded-full ${
                              student.attendanceRate >= 80 ? 'bg-green-500' :
                              student.attendanceRate >= 60 ? 'bg-yellow-500' : 'bg-red-500'
                            }`}
                            style={{ width: `${student.attendanceRate}%` }}
                          ></div>
                        </div>
                      </div>
                      <div className="text-xs text-gray-500">
                        {student.presentSessions}P, {student.lateSessions}L, {student.absentSessions}A
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm font-medium text-gray-900">{student.avgScore}/100</div>
                      <div className="text-xs text-gray-500">
                        {student.taskSubmissions} submissions, {student.totalPoints} points
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className={`inline-flex items-center space-x-2 px-2 py-1 rounded-full text-xs font-medium border ${getRiskColor(student.riskLevel)}`}>
                        <RiskIcon className="h-3 w-3" />
                        <span className="capitalize">{student.riskLevel} Risk</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                      {student.totalSessions} total
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {filteredStudents.length === 0 && (
          <div className="text-center py-12">
            <Users className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">No students found</h3>
            <p className="text-gray-600">Try adjusting your search or filter criteria</p>
          </div>
        )}
      </div>

      {/* Risk Assessment Guide */}
      <div className="bg-white p-6 rounded-lg shadow-sm border">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Risk Assessment Guide</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-green-50 border border-green-200 rounded-lg p-4">
            <div className="flex items-center space-x-2 mb-2">
              <TrendingUp className="h-5 w-5 text-green-600" />
              <span className="font-medium text-green-900">Low Risk</span>
            </div>
            <p className="text-sm text-green-700">
              Attendance ≥ 75% and Task Score ≥ 70. Student is performing well.
            </p>
          </div>
          
          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
            <div className="flex items-center space-x-2 mb-2">
              <TrendingDown className="h-5 w-5 text-yellow-600" />
              <span className="font-medium text-yellow-900">Medium Risk</span>
            </div>
            <p className="text-sm text-yellow-700">
              Attendance 60-75% or Task Score 50-70. Needs attention and support.
            </p>
          </div>
          
          <div className="bg-red-50 border border-red-200 rounded-lg p-4">
            <div className="flex items-center space-x-2 mb-2">
              <AlertTriangle className="h-5 w-5 text-red-600" />
              <span className="font-medium text-red-900">High Risk</span>
            </div>
            <p className="text-sm text-red-700">
              Attendance &lt; 60% or Task Score &lt; 50. Immediate intervention required.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StudentAnalytics;