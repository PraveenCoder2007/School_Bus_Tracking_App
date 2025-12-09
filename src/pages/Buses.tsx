import React, { useState } from 'react';
import { Plus, Search, MapPin, User } from 'lucide-react';

export const Buses: React.FC = () => {
  const [buses] = useState([
    { id: '1', number: 'BUS-001', driver: 'John Smith', route: 'Route A', status: 'Active', students: 45 },
    { id: '2', number: 'BUS-002', driver: 'Jane Doe', route: 'Route B', status: 'Active', students: 38 },
    { id: '3', number: 'BUS-003', driver: 'Mike Johnson', route: 'Route C', status: 'Idle', students: 0 },
  ]);

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-3xl font-semibold text-textPrimary">Bus Management</h1>
        <button className="bg-primary text-white px-4 py-2 rounded-lg hover:bg-opacity-90 flex items-center gap-2">
          <Plus size={20} />
          Add New Bus
        </button>
      </div>

      <div className="bg-white rounded-lg shadow border border-border p-6">
        <div className="mb-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-textSecondary" size={20} />
            <input type="text" placeholder="Search buses..." className="w-full pl-10 pr-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary" />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {buses.map((bus) => (
            <div key={bus.id} className="border border-border rounded-lg p-4 hover:shadow-md transition-shadow">
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-lg font-semibold text-textPrimary">{bus.number}</h3>
                <span className={`px-3 py-1 rounded-full text-xs font-medium ${bus.status === 'Active' ? 'bg-green-100 text-success' : 'bg-gray-100 text-gray-600'}`}>
                  {bus.status}
                </span>
              </div>
              <div className="space-y-2 text-sm">
                <div className="flex items-center gap-2 text-textSecondary">
                  <User size={16} />
                  <span>{bus.driver}</span>
                </div>
                <div className="flex items-center gap-2 text-textSecondary">
                  <MapPin size={16} />
                  <span>{bus.route}</span>
                </div>
                <div className="text-textSecondary">
                  Students: <span className="font-semibold text-textPrimary">{bus.students}</span>
                </div>
              </div>
              <button className="w-full mt-4 bg-primary text-white py-2 rounded-lg hover:bg-opacity-90">View Details</button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
