import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { Bus, MapPin, Clock, Phone, User, Navigation } from 'lucide-react';

export const Dashboard: React.FC = () => {
  const { user } = useAuth();
  const [children] = useState([
    { id: '1', name: 'Emma Wilson', class: '5-A', busNumber: 'BUS-001', stopName: 'Main Street' },
    { id: '2', name: 'Oliver Wilson', class: '3-B', busNumber: 'BUS-001', stopName: 'Main Street' },
  ]);
  const [selectedChild, setSelectedChild] = useState(children[0]);
  const [busInfo] = useState({
    number: 'BUS-001',
    driver: 'John Smith',
    phone: '+1234567890',
    status: 'On Trip',
    speed: 45,
    eta: '8 minutes',
    nextStop: 'Main Street'
  });

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-primary text-white p-6 shadow">
        <h1 className="text-2xl font-semibold">Welcome, {user?.name}</h1>
        <p className="text-sm opacity-90">Track your child's bus in real-time</p>
      </div>

      <div className="max-w-7xl mx-auto p-6">
        {children.length > 1 && (
          <div className="bg-white rounded-lg shadow border border-border p-4 mb-6">
            <h2 className="font-semibold text-textPrimary mb-3">Select Child</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {children.map((child) => (
                <button
                  key={child.id}
                  onClick={() => setSelectedChild(child)}
                  className={`p-4 rounded-lg border-2 text-left transition-colors ${
                    selectedChild.id === child.id
                      ? 'border-primary bg-blue-50'
                      : 'border-border hover:border-primary'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-primary text-white rounded-full flex items-center justify-center">
                      <User size={24} />
                    </div>
                    <div>
                      <p className="font-semibold text-textPrimary">{child.name}</p>
                      <p className="text-sm text-textSecondary">Class {child.class}</p>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 bg-white rounded-lg shadow border border-border p-4">
            <h2 className="font-semibold text-textPrimary mb-4">Live Bus Location</h2>
            <div className="bg-gray-100 rounded-lg h-[500px] flex items-center justify-center">
              <p className="text-textSecondary">Map View - Integration Coming Soon</p>
            </div>
          </div>

          <div className="space-y-6">
            <div className="bg-white rounded-lg shadow border border-border p-6">
              <h2 className="font-semibold text-textPrimary mb-4">Bus Information</h2>
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <Bus className="text-primary" size={20} />
                  <div>
                    <p className="text-sm text-textSecondary">Bus Number</p>
                    <p className="font-semibold text-textPrimary">{busInfo.number}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <User className="text-primary" size={20} />
                  <div>
                    <p className="text-sm text-textSecondary">Driver</p>
                    <p className="font-medium text-textPrimary">{busInfo.driver}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Phone className="text-primary" size={20} />
                  <div>
                    <p className="text-sm text-textSecondary">Contact</p>
                    <p className="font-medium text-textPrimary">{busInfo.phone}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Navigation className="text-primary" size={20} />
                  <div>
                    <p className="text-sm text-textSecondary">Speed</p>
                    <p className="font-medium text-textPrimary">{busInfo.speed} km/h</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <MapPin className="text-primary" size={20} />
                  <div>
                    <p className="text-sm text-textSecondary">Next Stop</p>
                    <p className="font-medium text-textPrimary">{busInfo.nextStop}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Clock className="text-primary" size={20} />
                  <div>
                    <p className="text-sm text-textSecondary">ETA</p>
                    <p className="font-semibold text-success text-lg">{busInfo.eta}</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow border border-border p-6">
              <h2 className="font-semibold text-textPrimary mb-4">Child Details</h2>
              <div className="space-y-3">
                <div>
                  <p className="text-sm text-textSecondary">Name</p>
                  <p className="font-medium text-textPrimary">{selectedChild.name}</p>
                </div>
                <div>
                  <p className="text-sm text-textSecondary">Class</p>
                  <p className="font-medium text-textPrimary">{selectedChild.class}</p>
                </div>
                <div>
                  <p className="text-sm text-textSecondary">Assigned Stop</p>
                  <p className="font-medium text-textPrimary">{selectedChild.stopName}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
