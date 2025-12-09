import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { Bus, MapPin, Users, Clock, Play, Square, CheckCircle, LogOut } from 'lucide-react';

export const Dashboard: React.FC = () => {
  const { user, logout } = useAuth();
  const [tripStatus, setTripStatus] = useState<'Not Started' | 'In Progress' | 'Completed'>('Not Started');
  const [startTime, setStartTime] = useState<Date | null>(null);

  const handleStartTrip = () => {
    setTripStatus('In Progress');
    setStartTime(new Date());
  };

  const handleEndTrip = () => {
    setTripStatus('Completed');
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-blue-600 text-white p-6 flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-semibold">Welcome, {user?.name}</h1>
          <p className="text-blue-100">Driver Portal</p>
        </div>
        <button onClick={logout} className="flex items-center gap-2 bg-blue-700 px-4 py-2 rounded-lg hover:bg-blue-800">
          <LogOut size={20} />
          Logout
        </button>
      </div>

      <div className="p-6 max-w-4xl mx-auto">
        <div className="bg-white rounded-lg shadow p-6 mb-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-semibold flex items-center gap-2">
              <Bus className="text-blue-600" size={24} />
              Current Trip
            </h2>
            <span className={`px-4 py-2 rounded-full text-sm font-medium ${
              tripStatus === 'Not Started' ? 'bg-gray-100 text-gray-700' :
              tripStatus === 'In Progress' ? 'bg-green-100 text-green-700' :
              'bg-blue-100 text-blue-700'
            }`}>
              {tripStatus}
            </span>
          </div>

          <div className="space-y-4 mb-6">
            <div className="flex items-center gap-3 text-gray-700">
              <MapPin size={20} />
              <span>Route A - Morning</span>
            </div>
            <div className="flex items-center gap-3 text-gray-700">
              <Users size={20} />
              <span>45 Students</span>
            </div>
            {startTime && (
              <div className="flex items-center gap-3 text-gray-700">
                <Clock size={20} />
                <span>Started: {startTime.toLocaleTimeString()}</span>
              </div>
            )}
          </div>

          <div className="flex gap-4">
            {tripStatus === 'Not Started' && (
              <button onClick={handleStartTrip} className="flex-1 bg-green-600 text-white py-3 rounded-lg font-medium hover:bg-green-700 flex items-center justify-center gap-2">
                <Play size={20} />
                Start Trip
              </button>
            )}
            {tripStatus === 'In Progress' && (
              <button onClick={handleEndTrip} className="flex-1 bg-red-600 text-white py-3 rounded-lg font-medium hover:bg-red-700 flex items-center justify-center gap-2">
                <Square size={20} />
                End Trip
              </button>
            )}
            {tripStatus === 'Completed' && (
              <div className="flex-1 bg-blue-100 text-blue-700 py-3 rounded-lg font-medium flex items-center justify-center gap-2">
                <CheckCircle size={20} />
                Trip Completed
              </div>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-white rounded-lg shadow p-6">
            <h3 className="text-gray-600 text-sm mb-2">Today's Trips</h3>
            <p className="text-3xl font-semibold text-gray-800">2</p>
          </div>
          <div className="bg-white rounded-lg shadow p-6">
            <h3 className="text-gray-600 text-sm mb-2">Total Students</h3>
            <p className="text-3xl font-semibold text-gray-800">45</p>
          </div>
          <div className="bg-white rounded-lg shadow p-6">
            <h3 className="text-gray-600 text-sm mb-2">Distance Today</h3>
            <p className="text-3xl font-semibold text-gray-800">32 km</p>
          </div>
        </div>
      </div>
    </div>
  );
};
