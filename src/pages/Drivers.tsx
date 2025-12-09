import React, { useState } from 'react';
import { Plus, Search, Edit2, Trash2, Phone, MapPin } from 'lucide-react';

export const Drivers: React.FC = () => {
  const [drivers] = useState([
    { id: '1', name: 'John Smith', phone: '+1234567890', license: 'DL12345', busNumber: 'BUS-001', status: 'Online', location: 'Route A' },
    { id: '2', name: 'Mike Johnson', phone: '+1234567891', license: 'DL12346', busNumber: 'BUS-002', status: 'Offline', location: 'Depot' },
    { id: '3', name: 'Sarah Williams', phone: '+1234567892', license: 'DL12347', busNumber: 'BUS-003', status: 'On Trip', location: 'Route B' },
  ]);

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-semibold text-textPrimary">Driver Management</h1>
        <button className="bg-primary text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-opacity-90">
          <Plus size={20} />
          Add Driver
        </button>
      </div>

      <div className="bg-white rounded-lg shadow border border-border p-6 mb-6">
        <div className="flex gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-textSecondary" size={20} />
            <input
              type="text"
              placeholder="Search drivers..."
              className="w-full pl-10 pr-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </div>
          <select className="px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary">
            <option>All Status</option>
            <option>Online</option>
            <option>Offline</option>
            <option>On Trip</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {drivers.map((driver) => (
          <div key={driver.id} className="bg-white rounded-lg shadow border border-border p-6">
            <div className="flex justify-between items-start mb-4">
              <div>
                <h3 className="text-lg font-semibold text-textPrimary">{driver.name}</h3>
                <p className="text-sm text-textSecondary">{driver.license}</p>
              </div>
              <span className={`px-3 py-1 rounded-full text-xs ${
                driver.status === 'Online' ? 'bg-green-100 text-green-800' :
                driver.status === 'On Trip' ? 'bg-blue-100 text-blue-800' :
                'bg-gray-100 text-gray-800'
              }`}>
                {driver.status}
              </span>
            </div>

            <div className="space-y-2 mb-4">
              <div className="flex items-center gap-2 text-sm text-textSecondary">
                <Phone size={16} />
                {driver.phone}
              </div>
              <div className="flex items-center gap-2 text-sm text-textSecondary">
                <MapPin size={16} />
                {driver.location}
              </div>
              <div className="text-sm">
                <span className="text-textSecondary">Assigned Bus: </span>
                <span className="font-medium text-primary">{driver.busNumber}</span>
              </div>
            </div>

            <div className="flex gap-2">
              <button className="flex-1 bg-primary text-white px-3 py-2 rounded-lg text-sm hover:bg-opacity-90 flex items-center justify-center gap-2">
                <Edit2 size={16} />
                Edit
              </button>
              <button className="px-3 py-2 border border-error text-error rounded-lg hover:bg-red-50">
                <Trash2 size={16} />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
