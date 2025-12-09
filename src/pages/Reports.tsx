import React, { useState } from 'react';
import { Download, Calendar, FileText, TrendingUp } from 'lucide-react';

export const Reports: React.FC = () => {
  const [trips] = useState([
    { id: '1', bus: 'BUS-001', route: 'Route A', type: 'Morning', date: '2024-01-15', startTime: '07:00 AM', endTime: '08:30 AM', duration: '1h 30m', students: 12 },
    { id: '2', bus: 'BUS-001', route: 'Route A', type: 'Evening', date: '2024-01-15', startTime: '03:00 PM', endTime: '04:45 PM', duration: '1h 45m', students: 12 },
    { id: '3', bus: 'BUS-002', route: 'Route B', type: 'Morning', date: '2024-01-15', startTime: '07:05 AM', endTime: '08:20 AM', duration: '1h 15m', students: 8 },
  ]);

  return (
    <div>
      <h1 className="text-3xl font-semibold text-textPrimary mb-6">Reports & Analytics</h1>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
        <div className="bg-white rounded-lg shadow border border-border p-6">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
              <FileText className="text-primary" size={20} />
            </div>
            <div>
              <p className="text-2xl font-semibold text-textPrimary">156</p>
              <p className="text-sm text-textSecondary">Total Trips</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow border border-border p-6">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
              <TrendingUp className="text-success" size={20} />
            </div>
            <div>
              <p className="text-2xl font-semibold text-textPrimary">98.5%</p>
              <p className="text-sm text-textSecondary">On-Time Rate</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow border border-border p-6">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 bg-yellow-100 rounded-lg flex items-center justify-center">
              <Calendar className="text-secondary" size={20} />
            </div>
            <div>
              <p className="text-2xl font-semibold text-textPrimary">1.2h</p>
              <p className="text-sm text-textSecondary">Avg Duration</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow border border-border p-6">
          <button className="w-full bg-primary text-white px-4 py-2 rounded-lg flex items-center justify-center gap-2 hover:bg-opacity-90">
            <Download size={20} />
            Export CSV
          </button>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow border border-border p-6 mb-6">
        <h2 className="font-semibold text-textPrimary mb-4">Filter Reports</h2>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <select className="px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary">
            <option>All Buses</option>
            <option>BUS-001</option>
            <option>BUS-002</option>
            <option>BUS-003</option>
          </select>
          <select className="px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary">
            <option>All Routes</option>
            <option>Route A</option>
            <option>Route B</option>
            <option>Route C</option>
          </select>
          <select className="px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary">
            <option>All Types</option>
            <option>Morning</option>
            <option>Evening</option>
          </select>
          <input
            type="date"
            className="px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
          />
        </div>
      </div>

      <div className="bg-white rounded-lg shadow border border-border overflow-hidden">
        <div className="p-4 bg-gray-50 border-b border-border">
          <h2 className="font-semibold text-textPrimary">Trip History</h2>
        </div>
        <table className="w-full">
          <thead className="bg-gray-50 border-b border-border">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-textSecondary uppercase">Date</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-textSecondary uppercase">Bus</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-textSecondary uppercase">Route</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-textSecondary uppercase">Type</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-textSecondary uppercase">Start Time</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-textSecondary uppercase">End Time</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-textSecondary uppercase">Duration</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-textSecondary uppercase">Students</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {trips.map((trip) => (
              <tr key={trip.id} className="hover:bg-gray-50">
                <td className="px-6 py-4 text-sm text-textPrimary">{trip.date}</td>
                <td className="px-6 py-4">
                  <span className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm">{trip.bus}</span>
                </td>
                <td className="px-6 py-4 text-sm text-textPrimary">{trip.route}</td>
                <td className="px-6 py-4">
                  <span className={`px-3 py-1 rounded-full text-xs ${
                    trip.type === 'Morning' ? 'bg-yellow-100 text-yellow-800' : 'bg-purple-100 text-purple-800'
                  }`}>
                    {trip.type}
                  </span>
                </td>
                <td className="px-6 py-4 text-sm text-textPrimary">{trip.startTime}</td>
                <td className="px-6 py-4 text-sm text-textPrimary">{trip.endTime}</td>
                <td className="px-6 py-4 text-sm text-textPrimary">{trip.duration}</td>
                <td className="px-6 py-4 text-sm text-textPrimary">{trip.students}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
