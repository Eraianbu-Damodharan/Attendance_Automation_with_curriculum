import React from 'react';
import { Session } from '../../contexts/DataContext';
import { Users, Clock, CheckCircle2, XCircle, AlertCircle } from 'lucide-react';

interface DropBoxesProps {
  session: Session;
}

const DropBoxes: React.FC<DropBoxesProps> = ({ session }) => {
  const presentStudents = session.students.filter(s => s.status === 'present');
  const lateStudents = session.students.filter(s => s.status === 'late');
  const outsideStudents = session.students.filter(s => s.status === 'outside');

  const dropBoxes = [
    {
      title: 'Present',
      count: presentStudents.length,
      students: presentStudents,
      icon: CheckCircle2,
      bgColor: 'bg-green-50',
      borderColor: 'border-green-200',
      textColor: 'text-green-800',
      iconColor: 'text-green-600'
    },
    {
      title: 'Late Comers',
      count: lateStudents.length,
      students: lateStudents,
      icon: Clock,
      bgColor: 'bg-yellow-50',
      borderColor: 'border-yellow-200',
      textColor: 'text-yellow-800',
      iconColor: 'text-yellow-600'
    },
    {
      title: 'Outside Zone',
      count: outsideStudents.length,
      students: outsideStudents,
      icon: XCircle,
      bgColor: 'bg-red-50',
      borderColor: 'border-red-200',
      textColor: 'text-red-800',
      iconColor: 'text-red-600'
    }
  ];

  return (
    <div className="bg-white p-6 rounded-lg shadow-sm border">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-semibold text-gray-900 flex items-center space-x-2">
          <Users className="h-6 w-6 text-blue-600" />
          <span>Drop Boxes</span>
        </h2>
        <div className="text-sm text-gray-500">
          Real-time student categorization
        </div>
      </div>

      <div className="space-y-4">
        {dropBoxes.map((box, index) => (
          <div
            key={index}
            className={`${box.bgColor} ${box.borderColor} border rounded-lg p-4 transition-all duration-300 hover:shadow-sm`}
          >
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center space-x-3">
                <div className={`p-2 rounded-full bg-white ${box.borderColor} border`}>
                  <box.icon className={`h-5 w-5 ${box.iconColor}`} />
                </div>
                <div>
                  <h3 className={`font-semibold ${box.textColor}`}>{box.title}</h3>
                  <p className="text-sm text-gray-600">{box.count} students</p>
                </div>
              </div>
              <div className={`text-2xl font-bold ${box.textColor}`}>
                {box.count}
              </div>
            </div>

            {box.students.length > 0 ? (
              <div className="space-y-2">
                {box.students.slice(0, 3).map((student) => (
                  <div
                    key={student.id}
                    className="flex items-center justify-between bg-white p-2 rounded border shadow-sm"
                  >
                    <div className="flex items-center space-x-3">
                      <div className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center">
                        <span className="text-sm font-medium text-gray-600">
                          {student.name.split(' ').map(n => n[0]).join('')}
                        </span>
                      </div>
                      <div>
                        <p className="font-medium text-gray-900">{student.name}</p>
                        <p className="text-sm text-gray-500">{student.registerNumber}</p>
                      </div>
                    </div>
                    {student.location && (
                      <div className="text-xs text-gray-400 flex items-center space-x-1">
                        <AlertCircle className="h-3 w-3" />
                        <span>Located</span>
                      </div>
                    )}
                  </div>
                ))}
                
                {box.students.length > 3 && (
                  <div className="text-center text-sm text-gray-500 py-2">
                    +{box.students.length - 3} more students
                  </div>
                )}
              </div>
            ) : (
              <div className="text-center text-gray-400 py-4">
                <Users className="h-8 w-8 mx-auto mb-2 opacity-50" />
                <p className="text-sm">No students in this category</p>
              </div>
            )}
          </div>
        ))}
      </div>

      <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
        <div className="flex items-start space-x-3">
          <AlertCircle className="h-5 w-5 text-blue-600 mt-0.5" />
          <div>
            <h4 className="font-medium text-blue-900">Auto-categorization Active</h4>
            <p className="text-sm text-blue-700 mt-1">
              Students are automatically moved between drop boxes based on their geo-location 
              and arrival time. You can manually override if needed.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DropBoxes;