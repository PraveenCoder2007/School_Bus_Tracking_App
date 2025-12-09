import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { Users, Activity, Server, TrendingUp, TrendingDown } from 'lucide-react';
import { LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

export const Dashboard: React.FC = () => {
  const { user } = useAuth();
  const [kpiData] = useState({
    totalBuses: 45,
    activeBuses: 38,
    totalStudents: 1247,
    activeRoutes: 28,
    trends: { buses: 5, students: 12, routes: 3, active: -2 }
  });

  const activityData = [
    { day: 'Mon', trips: 42 },
    { day: 'Tue', trips: 45 },
    { day: 'Wed', trips: 44 },
    { day: 'Thu', trips: 43 },
    { day: 'Fri', trips: 46 },
    { day: 'Sat', trips: 0 },
    { day: 'Sun', trips: 0 },
  ];

  const busStatusData = [
    { name: 'On Route', value: 38, color: '#31A31C' },
    { name: 'Idle', value: 5, color: '#FF9900' },
    { name: 'Maintenance', value: 2, color: '#D13212' },
  ];

  const recentActivities = [
    { id: '1', userName: 'Bus #12', action: 'Completed Route A - Morning', timestamp: new Date() },
    { id: '2', userName: 'Bus #7', action: 'Started Route B - Afternoon', timestamp: new Date() },
    { id: '3', userName: 'Driver John', action: 'Reported delay on Route C', timestamp: new Date() },
  ];

  const KPICard = ({ title, value, icon, trend }: any) => (
    <div className="bg-white p-6 rounded-lg shadow border border-border">
      <div className="flex items-center justify-between mb-4">
        <span className="text-textSecondary text-sm">{title}</span>
        {icon}
      </div>
      <div className="flex items-end justify-between">
        <span className="text-3xl font-semibold text-textPrimary">{value}</span>
        <div className={`flex items-center text-sm ${trend >= 0 ? 'text-success' : 'text-error'}`}>
          {trend >= 0 ? <TrendingUp size={16} /> : <TrendingDown size={16} />}
          <span className="ml-1">{Math.abs(trend)}%</span>
        </div>
      </div>
    </div>
  );

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-semibold text-textPrimary mb-2">Welcome back, {user?.name}</h1>
        <div className="flex items-center gap-4">
          <span className="px-3 py-1 bg-primary text-white rounded-full text-sm">{user?.role}</span>
          <span className="text-textSecondary text-sm">Last login: {user?.lastLogin?.toLocaleString()}</span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <KPICard title="Total Buses" value={kpiData.totalBuses} icon={<Server className="text-primary" size={24} />} trend={kpiData.trends.buses} />
        <KPICard title="Active Buses" value={kpiData.activeBuses} icon={<Activity className="text-success" size={24} />} trend={kpiData.trends.active} />
        <KPICard title="Total Students" value={kpiData.totalStudents} icon={<Users className="text-secondary" size={24} />} trend={kpiData.trends.students} />
        <KPICard title="Active Routes" value={kpiData.activeRoutes} icon={<TrendingUp className="text-warning" size={24} />} trend={kpiData.trends.routes} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        <div className="bg-white p-6 rounded-lg shadow border border-border">
          <h2 className="text-xl font-semibold text-textPrimary mb-4">Bus Trips (7 Days)</h2>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={activityData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="day" />
              <YAxis />
              <Tooltip />
              <Line type="monotone" dataKey="trips" stroke="#0066CC" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-white p-6 rounded-lg shadow border border-border">
          <h2 className="text-xl font-semibold text-textPrimary mb-4">Bus Status Distribution</h2>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie data={busStatusData} cx="50%" cy="50%" outerRadius={100} dataKey="value" label>
                {busStatusData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="bg-white p-6 rounded-lg shadow border border-border">
        <h2 className="text-xl font-semibold text-textPrimary mb-4">Recent Activity</h2>
        <div className="space-y-4">
          {recentActivities.map((activity) => (
            <div key={activity.id} className="flex items-center justify-between py-3 border-b border-border last:border-0">
              <div>
                <p className="text-textPrimary font-medium">{activity.userName}</p>
                <p className="text-textSecondary text-sm">{activity.action}</p>
              </div>
              <span className="text-textSecondary text-sm">{activity.timestamp.toLocaleTimeString()}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
