import React, { useState } from 'react';
import { Plus, Search, Edit2, Trash2, MapPin, Clock } from 'lucide-react';

export const Stops: React.FC = () => {
  const [stops] = useState([
    { id: '1', name: 'Main Street', route: 'Route A', type: 'Morning', order: 1, time: '07:00 AM', students: 12, lat: 40.7128, lng: -74.0060 },
    { id: '2', name: 'Park Avenue', route: 'Route A', type: 'Morning', order: 2, time: '07:15 AM', students: 8, lat: 40.7580, lng: -73.9855 },
    { id: '3', name: 'School Road', route: 'Route B', type: 'Morning', order: 1, time: '07:05 AM', students: 15, lat: 40.7489, lng: -73.9680 },
    { id: '4', name: 'Oak Street', route: 'Route B', type: 'Evening', order: 1, time: '03:30 PM', students: 10, lat: 40.7614, lng: -73.9776 },
  ]);

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-semibold text-textPrimary">Stop Management</h1>
        <button className="bg-primary text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-opacity-90">
          <Plus size={20} />
          Add Stop
        </button>
      </div>

      <div className="bg-white rounded-lg shadow border border-border p-6 mb-6">
        <div className="flex gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-textSecondary" size={20} />
            <input
              type="text"
              placeholder="Search stops..."
              className="w-full pl-10 pr-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </div>
          <select className="px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary">
            <option>All Routes</option>
            <option>Route A</option>
            <option>Route B</option>
          </select>
          <select className="px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary">
            <option>All Types</option>
            <option>Morning</option>
            <option>Evening</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-lg shadow border border-border overflow-hidden">
          <div className="p-4 bg-gray-50 border-b border-border">
            <h2 className="font-semibold text-textPrimary">Stop List</h2>
          </div>
          <div className="divide-y divide-border max-h-[600px] overflow-y-auto">
            {stops.map((stop) => (
              <div key={stop.id} className="p-4 hover:bg-gray-50">
                <div className="flex justify-between items-start mb-2">
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 bg-primary text-white rounded-full flex items-center justify-center text-sm font-semibold">
                      {stop.order}
                    </div>
                    <div>
                      <h3 className="font-semibold text-textPrimary">{stop.name}</h3>
                      <p className="text-sm text-textSecondary">{stop.route} - {stop.type}</p>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <button className="p-1 text-primary hover:bg-blue-50 rounded">
                      <Edit2 size={16} />
                    </button>
                    <button className="p-1 text-error hover:bg-red-50 rounded">
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>
                <div className="ml-11 space-y-1">
                  <div className="flex items-center gap-2 text-sm text-textSecondary">
                    <Clock size={14} />
                    {stop.time}
                  </div>
                  <div className="flex items-center gap-2 text-sm text-textSecondary">
                    <MapPin size={14} />
                    {stop.lat.toFixed(4)}, {stop.lng.toFixed(4)}
                  </div>
                  <p className="text-sm text-textSecondary">{stop.students} students</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-lg shadow border border-border p-4">
          <h2 className="font-semibold text-textPrimary mb-4">Map View</h2>
          <div className="bg-gray-100 rounded-lg h-[550px] flex items-center justify-center">
            <p className="text-textSecondary">Map integration coming soon</p>
          </div>
        </div>
      </div>
    </div>
  );
};
