import React from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { useData } from '../../contexts/DataContext';
import { Calendar, Clock, BookOpen, Trophy, TrendingUp, CheckCircle2 } from 'lucide-react';

const StudentDashboard: React.FC = () => {
  const { user } = useAuth();
  const { sessions, tasks, submissions } = useData();

  // Calculate student stats
  const totalSessions = sessions.length;
  const studentSubmissions = submissions.filter(s => s.studentId === user?.id);
  const totalPoints = studentSubmissions.reduce((sum, sub) => sum + sub.points, 0);
  const currentTasks = tasks.filter(task => 
    task.department === user?.department || task.department === 'IT'
  );
  const pendingTasks = currentTasks.filter(task => 
    !studentSubmissions.some(sub => sub.taskId === task.id)
  );

  // Mock attendance data
  const attendanceStats = {
    present: 18,
    late: 2,
    absent: 1,
    percentage: 90
  };

  const recentActivity = [
    { type: 'attendance', message: 'Marked present in Database Management', time: '2 hours ago', status: 'success' },
    { type: 'task', message: 'Submitted JavaScript Algorithm Practice', time: '1 day ago', status: 'success' },
    { type: 'attendance', message: 'Late arrival in Web Development', time: '2 days ago', status: 'warning' },
    { type: 'task', message: 'New task assigned: Database Design Case Study', time: '3 days ago', status: 'info' }
  ];

  const upcomingTasks = currentTasks.slice(0, 3);

  return (
    <div className="space-y-6">
      {/* Welcome Section */}
      <div className="bg-gradient-to-r from-blue-500 to-purple-600 text-white p-6 rounded-lg">
        <h2 className="text-2xl font-bold mb-2">Welcome back, {user?.name}!</h2>
        <p className="opacity-90">Here's your academic overview for today</p>
        <div className="mt-4 grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-white bg-opacity-20 p-4 rounded-lg">
            <div className="flex items-center space-x-2">
              <Calendar className="h-5 w-5" />
              <span className="font-medium">Attendance</span>
            </div>
            <p className="text-2xl font-bold mt-1">{attendanceStats.percentage}%</p>
          </div>
          <div className="bg-white bg-opacity-20 p-4 rounded-lg">
            <div className="flex items-center space-x-2">
              <Trophy className="h-5 w-5" />
              <span className="font-medium">Points Earned</span>
            </div>
            <p className="text-2xl font-bold mt-1">{totalPoints}</p>
          </div>
          <div className="bg-white bg-opacity-20 p-4 rounded-lg">
            <div className="flex items-center space-x-2">
              <BookOpen className="h-5 w-5" />
              <span className="font-medium">Tasks Pending</span>
            </div>
            <p className="text-2xl font-bold mt-1">{pendingTasks.length}</p>
          </div>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white p-6 rounded-lg shadow-sm border">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Present Days</p>
              <p className="text-3xl font-bold text-green-600">{attendanceStats.present}</p>
            </div>
            <div className="bg-green-50 p-3 rounded-lg">
              <CheckCircle2 className="h-6 w-6 text-green-600" />
            </div>
          </div>
          <div className="mt-4 flex items-center text-sm text-green-600">
            <TrendingUp className="h-4 w-4 mr-1" />
            <span>Great attendance!</span>
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-sm border">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Late Arrivals</p>
              <p className="text-3xl font-bold text-yellow-600">{attendanceStats.late}</p>
            </div>
            <div className="bg-yellow-50 p-3 rounded-lg">
              <Clock className="h-6 w-6 text-yellow-600" />
            </div>
          </div>
          <div className="mt-4 text-sm text-gray-600">
            <span>Try to arrive on time</span>
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-sm border">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Tasks Completed</p>
              <p className="text-3xl font-bold text-blue-600">{studentSubmissions.length}</p>
            </div>
            <div className="bg-blue-50 p-3 rounded-lg">
              <BookOpen className="h-6 w-6 text-blue-600" />
            </div>
          </div>
          <div className="mt-4 flex items-center text-sm text-blue-600">
            <Trophy className="h-4 w-4 mr-1" />
            <span>{totalPoints} points earned</span>
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-sm border">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Overall Grade</p>
              <p className="text-3xl font-bold text-purple-600">A-</p>
            </div>
            <div className="bg-purple-50 p-3 rounded-lg">
              <TrendingUp className="h-6 w-6 text-purple-600" />
            </div>
          </div>
          <div className="mt-4 text-sm text-gray-600">
            <span>Based on attendance & tasks</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Activity */}
        <div className="bg-white rounded-lg shadow-sm border">
          <div className="px-6 py-4 border-b">
            <h3 className="text-lg font-semibold text-gray-900">Recent Activity</h3>
          </div>
          <div className="p-6">
            <div className="space-y-4">
              {recentActivity.map((activity, index) => (
                <div key={index} className="flex items-start space-x-3">
                  <div className={`w-2 h-2 rounded-full mt-2 ${
                    activity.status === 'success' ? 'bg-green-500' :
                    activity.status === 'warning' ? 'bg-yellow-500' :
                    activity.status === 'info' ? 'bg-blue-500' : 'bg-gray-500'
                  }`}></div>
                  <div className="flex-1">
                    <p className="text-sm text-gray-900">{activity.message}</p>
                    <p className="text-xs text-gray-500">{activity.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Upcoming Tasks */}
        <div className="bg-white rounded-lg shadow-sm border">
          <div className="px-6 py-4 border-b">
            <h3 className="text-lg font-semibold text-gray-900">Upcoming Tasks</h3>
          </div>
          <div className="p-6">
            {upcomingTasks.length > 0 ? (
              <div className="space-y-4">
                {upcomingTasks.map((task) => (
                  <div key={task.id} className="border border-gray-200 rounded-lg p-4 hover:bg-gray-50 transition-colors">
                    <div className="flex items-center justify-between">
                      <div>
                        <h4 className="font-medium text-gray-900">{task.title}</h4>
                        <p className="text-sm text-gray-600 mt-1">{task.description}</p>
                        <div className="flex items-center space-x-4 mt-2">
                          <span className={`px-2 py-1 text-xs font-medium rounded-full ${
                            task.type === 'coding' ? 'bg-blue-100 text-blue-800' :
                            task.type === 'research' ? 'bg-green-100 text-green-800' :
                            task.type === 'technical' ? 'bg-purple-100 text-purple-800' :
                            'bg-gray-100 text-gray-800'
                          }`}>
                            {task.type}
                          </span>
                          <span className="text-xs text-gray-500">Due: {task.dueTime}</span>
                          <span className="text-xs text-gray-500">{task.points} points</span>
                        </div>
                      </div>
                      <div className={`w-3 h-3 rounded-full ${
                        studentSubmissions.some(sub => sub.taskId === task.id) ? 'bg-green-500' : 'bg-gray-300'
                      }`}></div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-8">
                <BookOpen className="h-8 w-8 text-gray-400 mx-auto mb-2" />
                <p className="text-gray-600">No upcoming tasks</p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Progress Chart */}
      <div className="bg-white rounded-lg shadow-sm border">
        <div className="px-6 py-4 border-b">
          <h3 className="text-lg font-semibold text-gray-900">Attendance Progress</h3>
        </div>
        <div className="p-6">
          <div className="space-y-4">
            <div>
              <div className="flex justify-between text-sm">
                <span>Present ({attendanceStats.present} days)</span>
                <span>{Math.round((attendanceStats.present / totalSessions) * 100)}%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div 
                  className="bg-green-500 h-2 rounded-full" 
                  style={{ width: `${(attendanceStats.present / (totalSessions || 1)) * 100}%` }}
                ></div>
              </div>
            </div>
            <div>
              <div className="flex justify-between text-sm">
                <span>Late ({attendanceStats.late} days)</span>
                <span>{Math.round((attendanceStats.late / totalSessions) * 100)}%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div 
                  className="bg-yellow-500 h-2 rounded-full" 
                  style={{ width: `${(attendanceStats.late / (totalSessions || 1)) * 100}%` }}
                ></div>
              </div>
            </div>
            <div>
              <div className="flex justify-between text-sm">
                <span>Absent ({attendanceStats.absent} days)</span>
                <span>{Math.round((attendanceStats.absent / totalSessions) * 100)}%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div 
                  className="bg-red-500 h-2 rounded-full" 
                  style={{ width: `${(attendanceStats.absent / (totalSessions || 1)) * 100}%` }}
                ></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StudentDashboard;