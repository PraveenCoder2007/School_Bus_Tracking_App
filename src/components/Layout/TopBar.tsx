import React, { useState } from 'react';
import { Bell, ChevronDown, Menu } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

interface TopBarProps {
  onMenuClick: () => void;
}

export const TopBar: React.FC<TopBarProps> = ({ onMenuClick }) => {
  const { user, logout } = useAuth();
  const [showDropdown, setShowDropdown] = useState(false);

  const getRoleBadgeColor = (role: string) => {
    switch (role) {
      case 'SuperAdmin': return 'bg-error text-white';
      case 'Admin': return 'bg-primary text-white';
      case 'Manager': return 'bg-success text-white';
      default: return 'bg-gray-500 text-white';
    }
  };

  return (
    <header className="fixed top-0 right-0 left-0 md:left-60 h-16 bg-white border-b border-border z-30 flex items-center justify-end px-6">
      <button onClick={onMenuClick} className="md:hidden p-2 hover:bg-gray-100 rounded absolute left-4">
        <Menu size={24} />
      </button>



      <div className="flex items-center gap-4">
        <button className="relative p-2 hover:bg-gray-100 rounded">
          <Bell size={20} />
          <span className="absolute top-1 right-1 w-4 h-4 bg-error text-white text-xs rounded-full flex items-center justify-center">2</span>
        </button>

        <span className={`px-3 py-1 rounded-full text-sm font-medium ${getRoleBadgeColor(user?.role || '')}`}>
          {user?.role}
        </span>

        <div className="relative">
          <button onClick={() => setShowDropdown(!showDropdown)} className="flex items-center gap-2 p-2 hover:bg-gray-100 rounded">
            <div className="w-8 h-8 bg-primary text-white rounded-full flex items-center justify-center font-semibold">
              {user?.name.charAt(0).toUpperCase()}
            </div>
            <ChevronDown size={16} />
          </button>

          {showDropdown && (
            <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg border border-border py-2">
              <div className="px-4 py-2 border-b border-border">
                <p className="font-semibold text-sm">{user?.name}</p>
                <p className="text-xs text-textSecondary">{user?.email}</p>
              </div>
              <button onClick={logout} className="w-full text-left px-4 py-2 hover:bg-gray-100 text-sm">Logout</button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};
