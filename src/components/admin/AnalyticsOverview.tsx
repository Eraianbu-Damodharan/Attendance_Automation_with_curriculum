import React, { useState } from 'react';
import { useData } from '../../contexts/DataContext';
import { BarChart3, Users, Calendar, TrendingUp, TrendingDown, Clock, Award } from 'lucide-react';

const AnalyticsOverview: React.FC = () => {
  const { sessions, students, tasks, submissions } = useData();
  const [selectedDepartment, setSelectedDepartment] = useState<string>('all');

  const departments = ['all', 'IT', 'Non-IT'];

  // Calculate overall statistics
  const totalSessions = sessions.length;
  const totalStudents = students.length;
  const activeSession = sessions.find(s => s.isActive);
  const completionRate = submissions.length > 0 ? Math.round((submissions.length / (tasks.length * students.length)) * 100) : 0;

  // Department-wise analytics
  const getDepartmentStats = (dept: string) => {
    const deptStudents = dept === 'all' ? students : students.filter(s => s.department === dept);
    const deptSessions = sessions.filter(session => 
      dept === 'all' || session.students.some(s => s.department === dept)
    );
    
    let presentCount = 0;
    let lateCount = 0;
    let absentCount = 0;
    
    deptSessions.forEach(session => {
      const relevantStudents = dept === 'all' ? session.students : session.students.filter(s => s.department === dept);
      presentCount += relevantStudents.filter(s => s.status === 'present').length;
      lateCount += relevantStudents.filter(s => s.status === 'late').length;
      absentCount += relevantStudents.filter(s => s.status === 'outside').length;
    });

    const total = presentCount + lateCount + absentCount;
    const attendanceRate = total > 0 ? Math.round((presentCount / total) * 100) : 0;

    return {
      students: deptStudents.length,
      sessions: deptSessions.length,
      present: presentCount,
      late: lateCount,
      absent: absentCount,
      attendanceRate
    };
  };

  const currentStats = getDepartmentStats(selectedDepartment);

  const chartData = [
    { label: 'Present', value: currentStats.present, color: 'bg-green-500', percentage: Math.round((currentStats.present / Math.max(currentStats.present + currentStats.late + currentStats.absent, 1)) * 100) },
    { label: 'Late', value: currentStats.late, color: 'bg-yellow-500', percentage: Math.round((currentStats.late / Math.max(currentStats.present + currentStats.late + currentStats.absent, 1)) * 100) },
    { label: 'Absent', value: currentStats.absent, color: 'bg-red-500', percentage: Math.round((currentStats.absent / Math.max(currentStats.present + currentStats.late + currentStats.absent, 1)) * 100) }
  ];

  const maxValue = Math.max(...chartData.map(d => d.value));

  return (
    <div className="space-y-6">
      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white p-6 rounded-lg shadow-sm border">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Total Sessions</p>
              <p className="text-3xl font-bold text-blue-600">{totalSessions}</p>
            </div>
            <div className="bg-blue-50 p-3 rounded-lg">
              <Calendar className="h-6 w-6 text-blue-600" />
            </div>
          </div>
          <div className="mt-4 flex items-center text-sm">
            <TrendingUp className="h-4 w-4 text-green-500 mr-1" />
            <span className="text-green-600">+12% from last week</span>
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-sm border">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Total Students</p>
              <p className="text-3xl font-bold text-green-600">{totalStudents}</p>
            </div>
            <div className="bg-green-50 p-3 rounded-lg">
              <Users className="h-6 w-6 text-green-600" />
            </div>
          </div>
          <div className="mt-4 flex items-center text-sm">
            <span className="text-gray-600">Active registrations</span>
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-sm border">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Average Attendance</p>
              <p className="text-3xl font-bold text-purple-600">{currentStats.attendanceRate}%</p>
            </div>
            <div className="bg-purple-50 p-3 rounded-lg">
              <BarChart3 className="h-6 w-6 text-purple-600" />
            </div>
          </div>
          <div className="mt-4 flex items-center text-sm">
            {currentStats.attendanceRate >= 80 ? (
              <>
                <TrendingUp className="h-4 w-4 text-green-500 mr-1" />
                <span className="text-green-600">Excellent performance</span>
              </>
            ) : (
              <>
                <TrendingDown className="h-4 w-4 text-red-500 mr-1" />
                <span className="text-red-600">Needs improvement</span>
              </>
            )}
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-sm border">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Task Completion</p>
              <p className="text-3xl font-bold text-orange-600">{completionRate}%</p>
            </div>
            <div className="bg-orange-50 p-3 rounded-lg">
              <Award className="h-6 w-6 text-orange-600" />
            </div>
          </div>
          <div className="mt-4 flex items-center text-sm">
            <Clock className="h-4 w-4 text-gray-500 mr-1" />
            <span className="text-gray-600">{submissions.length} submissions</span>
          </div>
        </div>
      </div>

      {/* Department Filter */}
      <div className="bg-white p-6 rounded-lg shadow-sm border">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-gray-900">Department Analytics</h3>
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
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="text-center p-4 bg-blue-50 rounded-lg border border-blue-200">
            <div className="text-3xl font-bold text-blue-600 mb-2">{currentStats.students}</div>
            <div className="text-sm text-blue-700">Students</div>
          </div>
          <div className="text-center p-4 bg-green-50 rounded-lg border border-green-200">
            <div className="text-3xl font-bold text-green-600 mb-2">{currentStats.sessions}</div>
            <div className="text-sm text-green-700">Sessions</div>
          </div>
          <div className="text-center p-4 bg-purple-50 rounded-lg border border-purple-200">
            <div className="text-3xl font-bold text-purple-600 mb-2">{currentStats.attendanceRate}%</div>
            <div className="text-sm text-purple-700">Attendance Rate</div>
          </div>
        </div>
      </div>

      {/* Attendance Breakdown Chart */}
      <div className="bg-white p-6 rounded-lg shadow-sm border">
        <h3 className="text-lg font-semibold text-gray-900 mb-6">Attendance Breakdown</h3>
        
        <div className="space-y-6">
          {chartData.map((item, index) => (
            <div key={index}>
              <div className="flex justify-between items-center mb-2">
                <div className="flex items-center space-x-2">
                  <div className={`w-4 h-4 rounded ${item.color}`}></div>
                  <span className="text-sm font-medium text-gray-700">{item.label}</span>
                </div>
                <span className="text-sm text-gray-600">{item.value} ({item.percentage}%)</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-3">
                <div 
                  className={`h-3 rounded-full transition-all duration-500 ${item.color}`}
                  style={{ width: `${maxValue > 0 ? (item.value / maxValue) * 100 : 0}%` }}
                ></div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-lg shadow-sm border">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Today's Summary</h3>
          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 bg-blue-50 rounded-lg">
              <div className="flex items-center space-x-3">
                <div className="bg-blue-100 p-2 rounded-lg">
                  <Calendar className="h-5 w-5 text-blue-600" />
                </div>
                <div>
                  <p className="font-medium text-gray-900">Active Session</p>
                  <p className="text-sm text-gray-600">
                    {activeSession ? `${activeSession.subject} - ${activeSession.startTime}` : 'No active session'}
                  </p>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between p-4 bg-green-50 rounded-lg">
              <div className="flex items-center space-x-3">
                <div className="bg-green-100 p-2 rounded-lg">
                  <Users className="h-5 w-5 text-green-600" />
                </div>
                <div>
                  <p className="font-medium text-gray-900">Present Today</p>
                  <p className="text-sm text-gray-600">{currentStats.present} students marked present</p>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between p-4 bg-yellow-50 rounded-lg">
              <div className="flex items-center space-x-3">
                <div className="bg-yellow-100 p-2 rounded-lg">
                  <Clock className="h-5 w-5 text-yellow-600" />
                </div>
                <div>
                  <p className="font-medium text-gray-900">Late Arrivals</p>
                  <p className="text-sm text-gray-600">{currentStats.late} students arrived late</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-sm border">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Task Performance</h3>
          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 bg-purple-50 rounded-lg">
              <div className="flex items-center space-x-3">
                <div className="bg-purple-100 p-2 rounded-lg">
                  <Award className="h-5 w-5 text-purple-600" />
                </div>
                <div>
                  <p className="font-medium text-gray-900">Total Tasks</p>
                  <p className="text-sm text-gray-600">{tasks.length} tasks available</p>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between p-4 bg-green-50 rounded-lg">
              <div className="flex items-center space-x-3">
                <div className="bg-green-100 p-2 rounded-lg">
                  <TrendingUp className="h-5 w-5 text-green-600" />
                </div>
                <div>
                  <p className="font-medium text-gray-900">Submissions</p>
                  <p className="text-sm text-gray-600">{submissions.length} tasks submitted</p>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between p-4 bg-orange-50 rounded-lg">
              <div className="flex items-center space-x-3">
                <div className="bg-orange-100 p-2 rounded-lg">
                  <BarChart3 className="h-5 w-5 text-orange-600" />
                </div>
                <div>
                  <p className="font-medium text-gray-900">Completion Rate</p>
                  <p className="text-sm text-gray-600">{completionRate}% overall completion</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AnalyticsOverview;