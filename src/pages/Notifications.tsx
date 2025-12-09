import React, { useState } from 'react';
import { Bell, Send, Filter } from 'lucide-react';

export const Notifications: React.FC = () => {
  const [notifications] = useState([
    { id: '1', type: 'Trip Start', bus: 'BUS-001', route: 'Route A', message: 'Morning trip started', recipients: 12, time: '07:00 AM', date: '2024-01-15' },
    { id: '2', type: '5-Min Alert', bus: 'BUS-001', route: 'Route A', message: 'Bus arriving at Main Street in 5 minutes', recipients: 5, time: '07:10 AM', date: '2024-01-15' },
    { id: '3', type: 'Arrived', bus: 'BUS-002', route: 'Route B', message: 'Bus reached School Road stop', recipients: 8, time: '07:15 AM', date: '2024-01-15' },
    { id: '4', type: 'Manual', bus: 'All', route: 'All', message: 'School will remain closed tomorrow due to holiday', recipients: 150, time: '02:30 PM', date: '2024-01-14' },
  ]);

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-semibold text-textPrimary">Notification Management</h1>
        <button className="bg-primary text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-opacity-90">
          <Send size={20} />
          Send Broadcast
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
        <div className="bg-white rounded-lg shadow border border-border p-6">
          <div className="flex items-center gap-4 mb-2">
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
              <Bell className="text-primary" size={24} />
            </div>
            <div>
              <p className="text-2xl font-semibold text-textPrimary">1,247</p>
              <p className="text-sm text-textSecondary">Total Sent Today</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow border border-border p-6">
          <div className="flex items-center gap-4 mb-2">
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
              <Send className="text-success" size={24} />
            </div>
            <div>
              <p className="text-2xl font-semibold text-textPrimary">98.5%</p>
              <p className="text-sm text-textSecondary">Delivery Rate</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow border border-border p-6">
          <h3 className="font-semibold text-textPrimary mb-3">Alert Settings</h3>
          <div className="space-y-2">
            <label className="flex items-center gap-2 text-sm">
              <input type="checkbox" defaultChecked className="rounded" />
              <span>Trip Start Alert</span>
            </label>
            <label className="flex items-center gap-2 text-sm">
              <input type="checkbox" defaultChecked className="rounded" />
              <span>5-Min ETA Alert</span>
            </label>
            <label className="flex items-center gap-2 text-sm">
              <input type="checkbox" defaultChecked className="rounded" />
              <span>Arrival Alert</span>
            </label>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow border border-border p-6 mb-6">
        <div className="flex gap-4">
          <select className="px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary">
            <option>All Types</option>
            <option>Trip Start</option>
            <option>5-Min Alert</option>
            <option>Arrived</option>
            <option>Manual</option>
          </select>
          <select className="px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary">
            <option>All Buses</option>
            <option>BUS-001</option>
            <option>BUS-002</option>
          </select>
          <input
            type="date"
            className="px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
          />
        </div>
      </div>

      <div className="bg-white rounded-lg shadow border border-border overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-50 border-b border-border">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-textSecondary uppercase">Time</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-textSecondary uppercase">Type</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-textSecondary uppercase">Bus/Route</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-textSecondary uppercase">Message</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-textSecondary uppercase">Recipients</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {notifications.map((notif) => (
              <tr key={notif.id} className="hover:bg-gray-50">
                <td className="px-6 py-4">
                  <div>
                    <p className="text-sm font-medium text-textPrimary">{notif.time}</p>
                    <p className="text-xs text-textSecondary">{notif.date}</p>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <span className={`px-3 py-1 rounded-full text-xs ${
                    notif.type === 'Trip Start' ? 'bg-blue-100 text-blue-800' :
                    notif.type === '5-Min Alert' ? 'bg-yellow-100 text-yellow-800' :
                    notif.type === 'Arrived' ? 'bg-green-100 text-green-800' :
                    'bg-purple-100 text-purple-800'
                  }`}>
                    {notif.type}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <div>
                    <p className="text-sm text-textPrimary">{notif.bus}</p>
                    <p className="text-xs text-textSecondary">{notif.route}</p>
                  </div>
                </td>
                <td className="px-6 py-4 text-sm text-textPrimary">{notif.message}</td>
                <td className="px-6 py-4 text-sm text-textPrimary">{notif.recipients} parents</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
