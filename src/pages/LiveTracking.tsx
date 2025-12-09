import React, { useState } from 'react';
import { MapPin, Navigation, Users, Clock } from 'lucide-react';

export const LiveTracking: React.FC = () => {
  const [buses] = useState([
    { id: '1', number: 'BUS-001', driver: 'John Smith', route: 'Route A', status: 'On Trip', students: 12, speed: 45, nextStop: 'Main Street', eta: '5 min' },
    { id: '2', number: 'BUS-002', driver: 'Mike Johnson', route: 'Route B', status: 'Idle', students: 8, speed: 0, nextStop: 'Depot', eta: '-' },
    { id: '3', number: 'BUS-003', driver: 'Sarah Williams', route: 'Route C', status: 'On Trip', students: 15, speed: 38, nextStop: 'Park Avenue', eta: '8 min' },
  ]);

  const [selectedBus, setSelectedBus] = useState(buses[0]);

  return (
    <div>
      <h1 className="text-3xl font-semibold text-textPrimary mb-6">Live Bus Tracking</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white rounded-lg shadow border border-border p-4">
          <div className="bg-gray-100 rounded-lg h-[600px] flex items-center justify-center relative">
            <p className="text-textSecondary">Live Map View - Integration Coming Soon</p>
            <div className="absolute top-4 right-4 bg-white rounded-lg shadow p-3">
              <div className="flex items-center gap-2 mb-2">
                <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                <span className="text-sm">On Trip</span>
              </div>
              <div className="flex items-center gap-2 mb-2">
                <div className="w-3 h-3 bg-gray-400 rounded-full"></div>
                <span className="text-sm">Idle</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                <span className="text-sm">Maintenance</span>
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <div className="bg-white rounded-lg shadow border border-border p-4">
            <h2 className="font-semibold text-textPrimary mb-4">Active Buses</h2>
            <div className="space-y-3 max-h-[250px] overflow-y-auto">
              {buses.map((bus) => (
                <div
                  key={bus.id}
                  onClick={() => setSelectedBus(bus)}
                  className={`p-3 rounded-lg border cursor-pointer transition-colors ${
                    selectedBus.id === bus.id ? 'border-primary bg-blue-50' : 'border-border hover:bg-gray-50'
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-semibold text-textPrimary">{bus.number}</span>
                    <span className={`px-2 py-1 rounded-full text-xs ${
                      bus.status === 'On Trip' ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'
                    }`}>
                      {bus.status}
                    </span>
                  </div>
                  <p className="text-sm text-textSecondary">{bus.driver}</p>
                  <p className="text-sm text-textSecondary">{bus.route}</p>
                </div>
              ))}
            </div>
          </div>

          {selectedBus && (
            <div className="bg-white rounded-lg shadow border border-border p-4">
              <h2 className="font-semibold text-textPrimary mb-4">Bus Details</h2>
              <div className="space-y-3">
                <div>
                  <p className="text-sm text-textSecondary">Bus Number</p>
                  <p className="font-semibold text-textPrimary">{selectedBus.number}</p>
                </div>
                <div>
                  <p className="text-sm text-textSecondary">Driver</p>
                  <p className="font-medium text-textPrimary">{selectedBus.driver}</p>
                </div>
                <div>
                  <p className="text-sm text-textSecondary">Route</p>
                  <p className="font-medium text-textPrimary">{selectedBus.route}</p>
                </div>
                <div className="flex items-center gap-2">
                  <Users size={16} className="text-textSecondary" />
                  <span className="text-textPrimary">{selectedBus.students} students</span>
                </div>
                <div className="flex items-center gap-2">
                  <Navigation size={16} className="text-textSecondary" />
                  <span className="text-textPrimary">{selectedBus.speed} km/h</span>
                </div>
                <div className="flex items-center gap-2">
                  <MapPin size={16} className="text-textSecondary" />
                  <span className="text-textPrimary">{selectedBus.nextStop}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock size={16} className="text-textSecondary" />
                  <span className="text-textPrimary">ETA: {selectedBus.eta}</span>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
