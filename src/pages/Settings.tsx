import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';

export const Settings: React.FC = () => {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState('profile');

  return (
    <div>
      <h1 className="text-3xl font-semibold text-textPrimary mb-6">Settings</h1>

      <div className="bg-white rounded-lg shadow border border-border">
        <div className="border-b border-border">
          <div className="flex gap-4 px-6">
            <button onClick={() => setActiveTab('profile')} className={`py-4 px-4 border-b-2 ${activeTab === 'profile' ? 'border-primary text-primary' : 'border-transparent text-textSecondary'}`}>
              Profile Settings
            </button>
            <button onClick={() => setActiveTab('security')} className={`py-4 px-4 border-b-2 ${activeTab === 'security' ? 'border-primary text-primary' : 'border-transparent text-textSecondary'}`}>
              Security
            </button>
            <button onClick={() => setActiveTab('notifications')} className={`py-4 px-4 border-b-2 ${activeTab === 'notifications' ? 'border-primary text-primary' : 'border-transparent text-textSecondary'}`}>
              Notifications
            </button>
            {user?.role === 'SuperAdmin' && (
              <button onClick={() => setActiveTab('system')} className={`py-4 px-4 border-b-2 ${activeTab === 'system' ? 'border-primary text-primary' : 'border-transparent text-textSecondary'}`}>
                System
              </button>
            )}
          </div>
        </div>

        <div className="p-6">
          {activeTab === 'profile' && (
            <div className="space-y-4 max-w-2xl">
              <div>
                <label className="block text-sm font-medium text-textPrimary mb-2">Name</label>
                <input type="text" defaultValue={user?.name} className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary" />
              </div>
              <div>
                <label className="block text-sm font-medium text-textPrimary mb-2">Email</label>
                <input type="email" defaultValue={user?.email} disabled className="w-full px-4 py-2 border border-border rounded-lg bg-gray-50" />
              </div>
              <div>
                <label className="block text-sm font-medium text-textPrimary mb-2">Phone</label>
                <input type="tel" className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary" />
              </div>
              <button className="bg-primary text-white px-6 py-2 rounded-lg hover:bg-opacity-90">Save Changes</button>
            </div>
          )}

          {activeTab === 'security' && (
            <div className="space-y-4 max-w-2xl">
              <div>
                <label className="block text-sm font-medium text-textPrimary mb-2">Current Password</label>
                <input type="password" className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary" />
              </div>
              <div>
                <label className="block text-sm font-medium text-textPrimary mb-2">New Password</label>
                <input type="password" className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary" />
              </div>
              <div>
                <label className="block text-sm font-medium text-textPrimary mb-2">Confirm Password</label>
                <input type="password" className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary" />
              </div>
              <button className="bg-primary text-white px-6 py-2 rounded-lg hover:bg-opacity-90">Change Password</button>
            </div>
          )}

          {activeTab === 'notifications' && (
            <div className="space-y-4 max-w-2xl">
              <div className="flex items-center justify-between py-3 border-b border-border">
                <div>
                  <p className="font-medium text-textPrimary">Email Notifications</p>
                  <p className="text-sm text-textSecondary">Receive email updates</p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input type="checkbox" className="sr-only peer" defaultChecked />
                  <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary/20 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
                </label>
              </div>
              <div className="flex items-center justify-between py-3 border-b border-border">
                <div>
                  <p className="font-medium text-textPrimary">In-app Notifications</p>
                  <p className="text-sm text-textSecondary">Show notifications in app</p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input type="checkbox" className="sr-only peer" defaultChecked />
                  <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary/20 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
                </label>
              </div>
            </div>
          )}

          {activeTab === 'system' && user?.role === 'SuperAdmin' && (
            <div className="space-y-4 max-w-2xl">
              <div>
                <h3 className="text-lg font-semibold text-textPrimary mb-4">API Keys</h3>
                <button className="bg-primary text-white px-6 py-2 rounded-lg hover:bg-opacity-90">Generate New Key</button>
              </div>
              <div className="pt-4">
                <h3 className="text-lg font-semibold text-textPrimary mb-4">Data Export</h3>
                <button className="bg-secondary text-white px-6 py-2 rounded-lg hover:bg-opacity-90">Export All Data</button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
