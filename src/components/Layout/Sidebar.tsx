import React from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, Users, Bus, MapPin, FileText, Settings, UserCircle, LogOut, ChevronLeft, ChevronRight, UserCog, GraduationCap, Navigation, Bell, MapPinned } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { UserRole } from '../../types';

interface SidebarProps {
  collapsed: boolean;
  onToggle: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ collapsed, onToggle }) => {
  const { logout, hasPermission } = useAuth();

  const menuItems = [
    { path: '/dashboard', icon: <LayoutDashboard size={20} />, label: 'Dashboard', allowedRoles: ['Admin'] as UserRole[] },
    { path: '/users', icon: <Users size={20} />, label: 'Users', allowedRoles: ['Admin'] as UserRole[] },
    { path: '/drivers', icon: <UserCog size={20} />, label: 'Drivers', allowedRoles: ['Admin'] as UserRole[] },
    { path: '/students', icon: <GraduationCap size={20} />, label: 'Students', allowedRoles: ['Admin'] as UserRole[] },
    { path: '/buses', icon: <Bus size={20} />, label: 'Buses', allowedRoles: ['Admin'] as UserRole[] },
    { path: '/routes', icon: <MapPin size={20} />, label: 'Routes', allowedRoles: ['Admin'] as UserRole[] },
    { path: '/stops', icon: <MapPinned size={20} />, label: 'Stops', allowedRoles: ['Admin'] as UserRole[] },
    { path: '/tracking', icon: <Navigation size={20} />, label: 'Live Tracking', allowedRoles: ['Admin'] as UserRole[] },
    { path: '/notifications', icon: <Bell size={20} />, label: 'Notifications', allowedRoles: ['Admin'] as UserRole[] },
    { path: '/reports', icon: <FileText size={20} />, label: 'Reports', allowedRoles: ['Admin'] as UserRole[] },
    { path: '/settings', icon: <Settings size={20} />, label: 'Settings', allowedRoles: ['Admin'] as UserRole[] },
    { path: '/profile', icon: <UserCircle size={20} />, label: 'Profile', allowedRoles: ['Admin'] as UserRole[] },
  ];

  const filteredMenuItems = menuItems.filter(item => hasPermission(item.allowedRoles));

  return (
    <aside className={`fixed left-0 top-0 h-screen bg-sidebar text-white transition-all duration-300 z-40 ${collapsed ? 'w-16' : 'w-60'}`}>
      <div className="flex items-center justify-between p-4 border-b border-gray-700">
        {!collapsed && <span className="font-semibold text-lg">School Bus Tracker</span>}
        <button onClick={onToggle} className="p-1 hover:bg-gray-700 rounded transition-colors">
          {collapsed ? <ChevronRight size={20} /> : <ChevronLeft size={20} />}
        </button>
      </div>

      <nav className="mt-6">
        {filteredMenuItems.map((item) => (
          <NavLink key={item.path} to={item.path} className={({ isActive }) => `flex items-center px-4 py-3 hover:bg-gray-700 transition-colors ${isActive ? 'bg-gray-700 border-l-4 border-primary' : ''}`} title={collapsed ? item.label : ''}>
            <span className="flex-shrink-0">{item.icon}</span>
            {!collapsed && <span className="ml-3">{item.label}</span>}
          </NavLink>
        ))}

        <button onClick={logout} className="flex items-center w-full px-4 py-3 hover:bg-gray-700 transition-colors mt-4" title={collapsed ? 'Logout' : ''}>
          <LogOut size={20} />
          {!collapsed && <span className="ml-3">Logout</span>}
        </button>
      </nav>
    </aside>
  );
};
