import React, { useState, useEffect } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { useData } from '../../contexts/DataContext';
import { MapPin, Navigation, Users, Zap, Clock } from 'lucide-react';

const GeofenceMap: React.FC = () => {
  const { sessions } = useData();
  const { user } = useAuth();
  const [selectedStudent, setSelectedStudent] = useState<string | null>(null);
  
  const activeSession = sessions.find(s => s.isActive && s.teacherId === user?.id);
  
  // Mock classroom location
  const classroomLocation = { lat: 40.7128, lng: -74.0060 };
  const geofenceRadius = 100; // meters

  // Simulate real-time location updates
  useEffect(() => {
    const interval = setInterval(() => {
      // This would be real location updates in production
    }, 5000);
    
    return () => clearInterval(interval);
  }, []);

  const getDistanceFromClassroom = (studentLat: number, studentLng: number) => {
    // Haversine formula for distance calculation
    const R = 6371e3; // Earth's radius in meters
    const φ1 = classroomLocation.lat * Math.PI / 180;
    const φ2 = studentLat * Math.PI / 180;
    const Δφ = (studentLat - classroomLocation.lat) * Math.PI / 180;
    const Δλ = (studentLng - classroomLocation.lng) * Math.PI / 180;

    const a = Math.sin(Δφ/2) * Math.sin(Δφ/2) +
              Math.cos(φ1) * Math.cos(φ2) *
              Math.sin(Δλ/2) * Math.sin(Δλ/2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));

    return R * c;
  };

  if (!activeSession) {
    return (
      <div className="bg-white p-8 rounded-lg shadow-sm border text-center">
        <MapPin className="h-12 w-12 text-gray-400 mx-auto mb-4" />
        <h3 className="text-lg font-medium text-gray-900 mb-2">No Active Session</h3>
        <p className="text-gray-600">Start a session to view the geo-fence map</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Map Container */}
      <div className="bg-white rounded-lg shadow-sm border overflow-hidden">
        <div className="bg-gray-50 px-6 py-4 border-b flex items-center justify-between">
          <h3 className="text-lg font-semibold text-gray-900 flex items-center space-x-2">
            <MapPin className="h-5 w-5 text-blue-600" />
            <span>Live Geo-fence Monitoring</span>
          </h3>
          <div className="flex items-center space-x-2 text-sm text-gray-600">
            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
            <span>Live Tracking</span>
          </div>
        </div>
        
        {/* Mock Map Display */}
        <div className="relative h-96 bg-gradient-to-br from-blue-100 to-green-100 flex items-center justify-center">
          {/* Classroom (Center) */}
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
            <div className="bg-blue-600 text-white p-4 rounded-lg shadow-lg flex items-center space-x-2">
              <Navigation className="h-5 w-5" />
              <span className="font-medium">Classroom</span>
            </div>
            
            {/* Geofence Circle */}
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 border-2 border-blue-400 border-dashed rounded-full opacity-60"></div>
          </div>

          {/* Student Markers */}
          {activeSession.students
            .filter(student => student.location)
            .map((student, index) => (
            <div
              key={student.id}
              className={`absolute cursor-pointer transform -translate-x-1/2 -translate-y-1/2 transition-all duration-300 hover:scale-110 ${
                selectedStudent === student.id ? 'scale-110 z-10' : ''
              }`}
              style={{
                top: `${45 + (index * 8)}%`,
                left: `${40 + (index * 10)}%`
              }}
              onClick={() => setSelectedStudent(selectedStudent === student.id ? null : student.id)}
            >
              <div className={`w-10 h-10 rounded-full flex items-center justify-center text-white font-bold shadow-lg ${
                student.status === 'present' ? 'bg-green-500' :
                student.status === 'late' ? 'bg-yellow-500' : 'bg-red-500'
              }`}>
                {student.name.split(' ').map(n => n[0]).join('')}
              </div>
              
              {selectedStudent === student.id && (
                <div className="absolute -top-16 left-1/2 transform -translate-x-1/2 bg-white p-2 rounded-lg shadow-lg border min-w-48 z-20">
                  <p className="font-medium text-gray-900">{student.name}</p>
                  <p className="text-sm text-gray-600">{student.registerNumber}</p>
                  <div className="flex items-center space-x-2 mt-1">
                    <div className={`w-2 h-2 rounded-full ${
                      student.status === 'present' ? 'bg-green-500' :
                      student.status === 'late' ? 'bg-yellow-500' : 'bg-red-500'
                    }`}></div>
                    <span className="text-xs text-gray-500 capitalize">{student.status}</span>
                  </div>
                  {student.location && (
                    <p className="text-xs text-gray-400 mt-1">
                      Distance: {Math.round(getDistanceFromClassroom(student.location.lat, student.location.lng))}m
                    </p>
                  )}
                </div>
              )}
            </div>
          ))}

          {/* Legend */}
          <div className="absolute bottom-4 left-4 bg-white p-4 rounded-lg shadow-lg border">
            <h4 className="font-medium text-gray-900 mb-3">Legend</h4>
            <div className="space-y-2">
              <div className="flex items-center space-x-2">
                <div className="w-4 h-4 bg-green-500 rounded-full"></div>
                <span className="text-sm text-gray-600">Present</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-4 h-4 bg-yellow-500 rounded-full"></div>
                <span className="text-sm text-gray-600">Late</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-4 h-4 bg-red-500 rounded-full"></div>
                <span className="text-sm text-gray-600">Absent</span>
              </div>
              <div className="flex items-center space-x-2 pt-2 border-t">
                <div className="w-4 h-1 border border-blue-400 border-dashed"></div>
                <span className="text-sm text-gray-600">Geofence (100m)</span>
              </div>
            </div>
          </div>

          {/* Stats */}
          <div className="absolute top-4 right-4 bg-white p-4 rounded-lg shadow-lg border">
            <div className="text-center">
              <div className="flex items-center space-x-2 mb-2">
                <Users className="h-4 w-4 text-blue-600" />
                <span className="text-sm font-medium text-gray-900">Live Count</span>
              </div>
              <div className="grid grid-cols-3 gap-2 text-xs">
                <div className="text-center">
                  <div className="text-lg font-bold text-green-600">
                    {activeSession.students.filter(s => s.status === 'present').length}
                  </div>
                  <div className="text-gray-600">Present</div>
                </div>
                <div className="text-center">
                  <div className="text-lg font-bold text-yellow-600">
                    {activeSession.students.filter(s => s.status === 'late').length}
                  </div>
                  <div className="text-gray-600">Late</div>
                </div>
                <div className="text-center">
                  <div className="text-lg font-bold text-red-600">
                    {activeSession.students.filter(s => s.status === 'outside').length}
                  </div>
                  <div className="text-gray-600">Absent</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Student List */}
      <div className="bg-white rounded-lg shadow-sm border">
        <div className="px-6 py-4 border-b">
          <h3 className="text-lg font-semibold text-gray-900">Student Location Status</h3>
        </div>
        <div className="divide-y divide-gray-200">
          {activeSession.students.map((student) => (
            <div key={student.id} className="px-6 py-4 hover:bg-gray-50">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center text-white font-bold ${
                    student.status === 'present' ? 'bg-green-500' :
                    student.status === 'late' ? 'bg-yellow-500' : 'bg-red-500'
                  }`}>
                    {student.name.split(' ').map(n => n[0]).join('')}
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">{student.name}</p>
                    <p className="text-sm text-gray-600">{student.registerNumber}</p>
                  </div>
                </div>
                
                <div className="flex items-center space-x-4">
                  {student.location ? (
                    <div className="text-right">
                      <div className="flex items-center space-x-2 text-sm text-gray-600">
                        <MapPin className="h-4 w-4" />
                        <span>{Math.round(getDistanceFromClassroom(student.location.lat, student.location.lng))}m away</span>
                      </div>
                      <div className="flex items-center space-x-2 text-xs text-gray-400">
                        <Clock className="h-3 w-3" />
                        <span>Last updated: 2 min ago</span>
                      </div>
                    </div>
                  ) : (
                    <div className="text-sm text-gray-400">No location data</div>
                  )}
                  
                  <div className={`px-3 py-1 rounded-full text-xs font-medium capitalize ${
                    student.status === 'present' ? 'bg-green-100 text-green-800' :
                    student.status === 'late' ? 'bg-yellow-100 text-yellow-800' :
                    'bg-red-100 text-red-800'
                  }`}>
                    {student.status}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default GeofenceMap;