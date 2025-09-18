import React, { useState } from 'react';
import { useData } from '../../contexts/DataContext';
import { Download, Calendar, Filter, FileText, Users, BarChart3, Clock } from 'lucide-react';

const ReportsManagement: React.FC = () => {
  const { sessions, students, submissions } = useData();
  const [selectedReportType, setSelectedReportType] = useState<string>('attendance');
  const [selectedPeriod, setSelectedPeriod] = useState<string>('month');
  const [selectedDepartment, setSelectedDepartment] = useState<string>('all');
  const [isGenerating, setIsGenerating] = useState(false);

  const reportTypes = [
    { id: 'attendance', name: 'Attendance Report', icon: Users, description: 'Detailed attendance records and statistics' },
    { id: 'tasks', name: 'Task Performance Report', icon: BarChart3, description: 'Student task completion and performance' },
    { id: 'summary', name: 'Summary Report', icon: FileText, description: 'Overall academic performance summary' },
    { id: 'daily', name: 'Daily Report', icon: Calendar, description: 'Day-wise attendance and activity report' }
  ];

  const periods = [
    { id: 'week', name: 'This Week' },
    { id: 'month', name: 'This Month' },
    { id: 'semester', name: 'This Semester' },
    { id: 'custom', name: 'Custom Range' }
  ];

  const departments = [
    { id: 'all', name: 'All Departments' },
    { id: 'IT', name: 'Information Technology' },
    { id: 'Non-IT', name: 'Non-IT' }
  ];

  const generateReport = async () => {
    setIsGenerating(true);
    
    // Simulate report generation
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    // Mock report data
    const reportData = {
      attendance: {
        totalSessions: sessions.length,
        totalStudents: students.length,
        averageAttendance: 85,
        presentCount: 156,
        lateCount: 23,
        absentCount: 12
      },
      tasks: {
        totalTasks: 4,
        totalSubmissions: submissions.length,
        completionRate: Math.round((submissions.length / (4 * students.length)) * 100),
        averageScore: 87
      }
    };

    setIsGenerating(false);
    
    // In a real application, this would download a PDF/Excel file
    alert(`${reportTypes.find(r => r.id === selectedReportType)?.name} generated successfully!\n\nReport includes data for ${departments.find(d => d.id === selectedDepartment)?.name} - ${periods.find(p => p.id === selectedPeriod)?.name}`);
  };

  const recentReports = [
    { name: 'Monthly Attendance Report - November 2024', date: '2024-11-01', type: 'attendance', size: '2.3 MB' },
    { name: 'Task Performance Report - Week 44', date: '2024-10-28', type: 'tasks', size: '1.8 MB' },
    { name: 'Daily Summary - October 2024', date: '2024-10-25', type: 'daily', size: '3.1 MB' },
    { name: 'Semester Overview - Fall 2024', date: '2024-10-20', type: 'summary', size: '4.2 MB' }
  ];

  const quickStats = [
    { label: 'Total Sessions', value: sessions.length, icon: Calendar, color: 'text-blue-600 bg-blue-50' },
    { label: 'Active Students', value: students.length, icon: Users, color: 'text-green-600 bg-green-50' },
    { label: 'Task Submissions', value: submissions.length, icon: FileText, color: 'text-purple-600 bg-purple-50' },
    { label: 'Reports Generated', value: recentReports.length, icon: BarChart3, color: 'text-orange-600 bg-orange-50' }
  ];

  return (
    <div className="space-y-6">
      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {quickStats.map((stat, index) => (
          <div key={index} className="bg-white p-6 rounded-lg shadow-sm border">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">{stat.label}</p>
                <p className="text-3xl font-bold text-gray-900">{stat.value}</p>
              </div>
              <div className={`p-3 rounded-lg ${stat.color}`}>
                <stat.icon className="h-6 w-6" />
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Report Generator */}
      <div className="bg-white p-6 rounded-lg shadow-sm border">
        <h3 className="text-xl font-semibold text-gray-900 mb-6 flex items-center space-x-2">
          <FileText className="h-6 w-6 text-blue-600" />
          <span>Generate New Report</span>
        </h3>

        {/* Report Type Selection */}
        <div className="mb-6">
          <label className="block text-sm font-medium text-gray-700 mb-3">Report Type</label>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {reportTypes.map((type) => (
              <div
                key={type.id}
                className={`cursor-pointer border rounded-lg p-4 transition-all duration-200 ${
                  selectedReportType === type.id
                    ? 'border-blue-500 bg-blue-50'
                    : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'
                }`}
                onClick={() => setSelectedReportType(type.id)}
              >
                <div className="flex items-center space-x-3 mb-2">
                  <type.icon className={`h-5 w-5 ${
                    selectedReportType === type.id ? 'text-blue-600' : 'text-gray-500'
                  }`} />
                  <h4 className={`font-medium ${
                    selectedReportType === type.id ? 'text-blue-900' : 'text-gray-900'
                  }`}>
                    {type.name}
                  </h4>
                </div>
                <p className="text-xs text-gray-600">{type.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Filters */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Time Period</label>
            <select
              value={selectedPeriod}
              onChange={(e) => setSelectedPeriod(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
            >
              {periods.map((period) => (
                <option key={period.id} value={period.id}>
                  {period.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Department</label>
            <select
              value={selectedDepartment}
              onChange={(e) => setSelectedDepartment(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
            >
              {departments.map((dept) => (
                <option key={dept.id} value={dept.id}>
                  {dept.name}
                </option>
              ))}
            </select>
          </div>

          <div className="flex items-end">
            <button
              onClick={generateReport}
              disabled={isGenerating}
              className="w-full flex items-center justify-center space-x-2 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white px-4 py-2 rounded-lg font-medium transition-colors duration-200"
            >
              {isGenerating ? (
                <>
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                  <span>Generating...</span>
                </>
              ) : (
                <>
                  <Download className="h-4 w-4" />
                  <span>Generate Report</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Report Preview */}
        <div className="bg-gray-50 p-4 rounded-lg border">
          <h4 className="font-medium text-gray-900 mb-2">Report Preview</h4>
          <div className="text-sm text-gray-600 space-y-1">
            <p><strong>Type:</strong> {reportTypes.find(r => r.id === selectedReportType)?.name}</p>
            <p><strong>Period:</strong> {periods.find(p => p.id === selectedPeriod)?.name}</p>
            <p><strong>Department:</strong> {departments.find(d => d.id === selectedDepartment)?.name}</p>
            <p><strong>Format:</strong> PDF & Excel</p>
            <p><strong>Estimated Size:</strong> ~2.5 MB</p>
          </div>
        </div>
      </div>

      {/* Recent Reports */}
      <div className="bg-white p-6 rounded-lg shadow-sm border">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-xl font-semibold text-gray-900 flex items-center space-x-2">
            <Clock className="h-6 w-6 text-green-600" />
            <span>Recent Reports</span>
          </h3>
          <button className="text-sm text-blue-600 hover:text-blue-700 font-medium">
            View All
          </button>
        </div>

        <div className="space-y-4">
          {recentReports.map((report, index) => (
            <div key={index} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
              <div className="flex items-center space-x-4">
                <div className="bg-blue-50 p-2 rounded-lg">
                  <FileText className="h-5 w-5 text-blue-600" />
                </div>
                <div>
                  <h4 className="font-medium text-gray-900">{report.name}</h4>
                  <div className="flex items-center space-x-4 text-sm text-gray-600">
                    <span>Generated on {report.date}</span>
                    <span>•</span>
                    <span>{report.size}</span>
                    <span>•</span>
                    <span className="capitalize">{report.type} report</span>
                  </div>
                </div>
              </div>
              <button className="flex items-center space-x-2 text-blue-600 hover:text-blue-700 font-medium">
                <Download className="h-4 w-4" />
                <span>Download</span>
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Report Schedule */}
      <div className="bg-white p-6 rounded-lg shadow-sm border">
        <h3 className="text-xl font-semibold text-gray-900 mb-4 flex items-center space-x-2">
          <Calendar className="h-6 w-6 text-purple-600" />
          <span>Scheduled Reports</span>
        </h3>
        
        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
          <div className="flex items-center space-x-2 text-yellow-800">
            <Calendar className="h-5 w-5" />
            <span className="font-medium">Automated Report Schedule</span>
          </div>
          <p className="text-sm text-yellow-700 mt-2">
            Set up automatic report generation for daily, weekly, and monthly intervals. 
            Reports will be generated and emailed to designated administrators.
          </p>
          <button className="mt-3 text-sm bg-yellow-100 hover:bg-yellow-200 text-yellow-800 px-3 py-1 rounded font-medium transition-colors">
            Configure Schedule
          </button>
        </div>
      </div>
    </div>
  );
};

export default ReportsManagement;