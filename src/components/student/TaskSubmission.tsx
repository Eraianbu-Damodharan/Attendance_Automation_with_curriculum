import React, { useState } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { useData } from '../../contexts/DataContext';
import { BookOpen, Clock, Trophy, Upload, CheckCircle2, AlertCircle, Calendar } from 'lucide-react';

const TaskSubmission: React.FC = () => {
  const { user } = useAuth();
  const { tasks, submissions, submitTask } = useData();
  const [selectedTask, setSelectedTask] = useState<string | null>(null);
  const [submissionContent, setSubmissionContent] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const studentSubmissions = submissions.filter(s => s.studentId === user?.id);
  const availableTasks = tasks.filter(task => 
    (task.department === user?.department || task.department === 'IT') &&
    !studentSubmissions.some(sub => sub.taskId === task.id)
  );
  const completedTasks = tasks.filter(task => 
    studentSubmissions.some(sub => sub.taskId === task.id)
  );

  const totalPoints = studentSubmissions.reduce((sum, sub) => sum + sub.points, 0);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedTask || !submissionContent.trim()) return;

    setIsSubmitting(true);
    
    // Simulate submission delay
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    submitTask(selectedTask, user?.id || '', submissionContent);
    setSelectedTask(null);
    setSubmissionContent('');
    setIsSubmitting(false);
  };

  const getTaskTypeColor = (type: string) => {
    switch (type) {
      case 'coding': return 'bg-blue-100 text-blue-800';
      case 'research': return 'bg-green-100 text-green-800';
      case 'technical': return 'bg-purple-100 text-purple-800';
      case 'aptitude': return 'bg-yellow-100 text-yellow-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getPriorityColor = (dueTime: string) => {
    const now = new Date();
    const currentTime = now.getHours() * 60 + now.getMinutes();
    const [hours, minutes] = dueTime.split(':').map(Number);
    const dueMinutes = hours * 60 + minutes;
    const timeLeft = dueMinutes - currentTime;

    if (timeLeft < 30) return 'border-red-200 bg-red-50';
    if (timeLeft < 60) return 'border-yellow-200 bg-yellow-50';
    return 'border-green-200 bg-green-50';
  };

  return (
    <div className="space-y-6">
      {/* Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-lg shadow-sm border">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Total Points</p>
              <p className="text-3xl font-bold text-blue-600">{totalPoints}</p>
            </div>
            <div className="bg-blue-50 p-3 rounded-lg">
              <Trophy className="h-6 w-6 text-blue-600" />
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-sm border">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Tasks Completed</p>
              <p className="text-3xl font-bold text-green-600">{completedTasks.length}</p>
            </div>
            <div className="bg-green-50 p-3 rounded-lg">
              <CheckCircle2 className="h-6 w-6 text-green-600" />
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-sm border">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Pending Tasks</p>
              <p className="text-3xl font-bold text-orange-600">{availableTasks.length}</p>
            </div>
            <div className="bg-orange-50 p-3 rounded-lg">
              <Clock className="h-6 w-6 text-orange-600" />
            </div>
          </div>
        </div>
      </div>

      {/* Available Tasks */}
      <div className="bg-white rounded-lg shadow-sm border">
        <div className="px-6 py-4 border-b">
          <h3 className="text-lg font-semibold text-gray-900 flex items-center space-x-2">
            <BookOpen className="h-5 w-5 text-blue-600" />
            <span>Available Tasks</span>
          </h3>
        </div>
        <div className="p-6">
          {availableTasks.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {availableTasks.map((task) => (
                <div 
                  key={task.id} 
                  className={`border rounded-lg p-6 transition-all duration-200 hover:shadow-md cursor-pointer ${
                    selectedTask === task.id ? 'border-blue-500 bg-blue-50' : getPriorityColor(task.dueTime)
                  }`}
                  onClick={() => setSelectedTask(selectedTask === task.id ? null : task.id)}
                >
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-2">{task.title}</h4>
                      <p className="text-sm text-gray-600">{task.description}</p>
                    </div>
                    <div className="text-right">
                      <div className="text-lg font-bold text-blue-600">{task.points}</div>
                      <div className="text-xs text-gray-500">points</div>
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <span className={`px-2 py-1 text-xs font-medium rounded-full ${getTaskTypeColor(task.type)}`}>
                        {task.type}
                      </span>
                      <span className="text-xs text-gray-500">{task.department}</span>
                    </div>
                    <div className="flex items-center space-x-2 text-sm text-gray-600">
                      <Clock className="h-4 w-4" />
                      <span>Due {task.dueTime}</span>
                    </div>
                  </div>

                  {selectedTask === task.id && (
                    <div className="mt-4 pt-4 border-t border-blue-200">
                      <form onSubmit={handleSubmit}>
                        <div className="mb-4">
                          <label htmlFor="submission" className="block text-sm font-medium text-gray-700 mb-2">
                            Your Submission
                          </label>
                          <textarea
                            id="submission"
                            value={submissionContent}
                            onChange={(e) => setSubmissionContent(e.target.value)}
                            rows={4}
                            className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                            placeholder="Enter your submission content here..."
                            required
                          />
                        </div>
                        
                        <div className="flex space-x-3">
                          <button
                            type="submit"
                            disabled={isSubmitting || !submissionContent.trim()}
                            className="flex items-center space-x-2 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white px-4 py-2 rounded-lg font-medium transition-colors duration-200"
                          >
                            {isSubmitting ? (
                              <>
                                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                                <span>Submitting...</span>
                              </>
                            ) : (
                              <>
                                <Upload className="h-4 w-4" />
                                <span>Submit Task</span>
                              </>
                            )}
                          </button>
                          
                          <button
                            type="button"
                            onClick={() => setSelectedTask(null)}
                            className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg font-medium hover:bg-gray-50 transition-colors duration-200"
                          >
                            Cancel
                          </button>
                        </div>
                      </form>
                    </div>
                  )}
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <BookOpen className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">No pending tasks</h3>
              <p className="text-gray-600">Great job! You've completed all available tasks.</p>
            </div>
          )}
        </div>
      </div>

      {/* Completed Tasks */}
      {completedTasks.length > 0 && (
        <div className="bg-white rounded-lg shadow-sm border">
          <div className="px-6 py-4 border-b">
            <h3 className="text-lg font-semibold text-gray-900 flex items-center space-x-2">
              <CheckCircle2 className="h-5 w-5 text-green-600" />
              <span>Completed Tasks</span>
            </h3>
          </div>
          <div className="p-6">
            <div className="space-y-4">
              {completedTasks.map((task) => {
                const submission = studentSubmissions.find(sub => sub.taskId === task.id);
                return (
                  <div key={task.id} className="border border-gray-200 rounded-lg p-4 bg-green-50">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center space-x-3 mb-2">
                          <h4 className="font-medium text-gray-900">{task.title}</h4>
                          <CheckCircle2 className="h-5 w-5 text-green-600" />
                        </div>
                        <p className="text-sm text-gray-600 mb-3">{task.description}</p>
                        
                        <div className="flex items-center space-x-4">
                          <span className={`px-2 py-1 text-xs font-medium rounded-full ${getTaskTypeColor(task.type)}`}>
                            {task.type}
                          </span>
                          <div className="flex items-center space-x-2 text-sm text-gray-600">
                            <Calendar className="h-4 w-4" />
                            <span>Submitted {submission ? new Date(submission.submittedAt).toLocaleDateString() : ''}</span>
                          </div>
                        </div>
                      </div>
                      
                      <div className="text-right">
                        <div className="text-lg font-bold text-green-600">+{task.points}</div>
                        <div className="text-xs text-green-700">Points Earned</div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* Task Guidelines */}
      <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-6">
        <div className="flex items-start space-x-3">
          <AlertCircle className="h-5 w-5 text-yellow-600 mt-0.5" />
          <div>
            <h4 className="font-medium text-yellow-900 mb-2">Task Submission Guidelines</h4>
            <ul className="text-sm text-yellow-700 space-y-1">
              <li>• Submit tasks before the due time to earn full points</li>
              <li>• Late submissions may receive reduced points</li>
              <li>• Provide clear and detailed responses for better evaluation</li>
              <li>• Points earned contribute to your internal assessment marks</li>
              <li>• Contact your instructor if you need clarification on any task</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TaskSubmission;