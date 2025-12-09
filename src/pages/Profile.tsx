import React from 'react';
import { useAuth } from '../context/AuthContext';

export const Profile: React.FC = () => {
  const { user } = useAuth();

  return (
    <div>
      <h1 className="text-3xl font-semibold text-textPrimary mb-6">Profile</h1>
      <div className="bg-white rounded-lg shadow border border-border p-6 max-w-2xl">
        <div className="flex items-center mb-6">
          <div className="w-20 h-20 bg-primary text-white rounded-full flex items-center justify-center text-3xl font-semibold">
            {user?.name.charAt(0).toUpperCase()}
          </div>
          <div className="ml-4">
            <h2 className="text-2xl font-semibold text-textPrimary">{user?.name}</h2>
            <p className="text-textSecondary">{user?.email}</p>
          </div>
        </div>

        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-textPrimary mb-2">Role</label>
            <input type="text" value={user?.role} disabled className="w-full px-4 py-2 border border-border rounded-lg bg-gray-50" />
          </div>
          <div>
            <label className="block text-sm font-medium text-textPrimary mb-2">Last Login</label>
            <input type="text" value={user?.lastLogin?.toLocaleString()} disabled className="w-full px-4 py-2 border border-border rounded-lg bg-gray-50" />
          </div>
        </div>
      </div>
    </div>
  );
};
