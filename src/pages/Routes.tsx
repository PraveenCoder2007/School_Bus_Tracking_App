import React, { useState } from 'react';
import { Plus, MapPin } from 'lucide-react';

export const BusRoutes: React.FC = () => {
  const [routes] = useState([
    { id: '1', name: 'Route A', stops: 12, distance: '15 km', duration: '45 min', buses: 3 },
    { id: '2', name: 'Route B', stops: 8, distance: '10 km', duration: '30 min', buses: 2 },
    { id: '3', name: 'Route C', stops: 15, distance: '20 km', duration: '60 min', buses: 4 },
  ]);

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-3xl font-semibold text-textPrimary">Routes Management</h1>
        <button className="bg-primary text-white px-4 py-2 rounded-lg hover:bg-opacity-90 flex items-center gap-2">
          <Plus size={20} />
          Add New Route
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {routes.map((route) => (
          <div key={route.id} className="bg-white rounded-lg shadow border border-border p-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 bg-primary bg-opacity-10 rounded-full flex items-center justify-center">
                <MapPin className="text-primary" size={24} />
              </div>
              <h3 className="text-xl font-semibold text-textPrimary">{route.name}</h3>
            </div>
            <div className="space-y-2 text-sm text-textSecondary">
              <div className="flex justify-between">
                <span>Stops:</span>
                <span className="font-semibold text-textPrimary">{route.stops}</span>
              </div>
              <div className="flex justify-between">
                <span>Distance:</span>
                <span className="font-semibold text-textPrimary">{route.distance}</span>
              </div>
              <div className="flex justify-between">
                <span>Duration:</span>
                <span className="font-semibold text-textPrimary">{route.duration}</span>
              </div>
              <div className="flex justify-between">
                <span>Buses:</span>
                <span className="font-semibold text-textPrimary">{route.buses}</span>
              </div>
            </div>
            <button className="w-full mt-4 bg-primary text-white py-2 rounded-lg hover:bg-opacity-90">View on Map</button>
          </div>
        ))}
      </div>
    </div>
  );
};
