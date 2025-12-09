import React, { useState, useEffect } from 'react';
import { Search, Filter, Plus, Download, Trash2, Edit, X } from 'lucide-react';
import { User, UserRole } from '../types';
import { collection, getDocs, doc, updateDoc, deleteDoc, setDoc } from 'firebase/firestore';
import { createUserWithEmailAndPassword } from 'firebase/auth';
import { auth, db } from '../config/firebase';

export const Users: React.FC = () => {
  const [users, setUsers] = useState<User[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const [showPanel, setShowPanel] = useState(false);
  const [showAddModal, setShowAddModal] = useState(false);
  const [newUser, setNewUser] = useState({ name: '', email: '', password: '', role: 'Parent' as UserRole, phone: '' });

  useEffect(() => {
    loadUsers();
  }, []);

  const loadUsers = async () => {
    const usersSnapshot = await getDocs(collection(db, 'Users'));
    const usersData = usersSnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data(),
      createdAt: doc.data().createdAt?.toDate(),
      lastLogin: doc.data().lastLogin?.toDate(),
    })) as User[];
    setUsers(usersData);
  };

  const handleAddUser = async () => {
    try {
      const tempAuth = auth;
      const userCredential = await createUserWithEmailAndPassword(tempAuth, newUser.email, newUser.password);
      await setDoc(doc(db, 'Users', userCredential.user.uid), {
        name: newUser.name,
        email: newUser.email,
        phone: newUser.phone,
        role: newUser.role,
        status: 'Active',
        createdAt: new Date(),
        lastLogin: new Date(),
      });
      await tempAuth.signOut();
      const createdEmail = newUser.email;
      const createdPassword = newUser.password;
      setShowAddModal(false);
      setNewUser({ name: '', email: '', password: '', role: 'Parent', phone: '' });
      loadUsers();
      alert(`User created successfully!\n\nEmail: ${createdEmail}\nPassword: ${createdPassword}\n\nPlease save these credentials.`);
    } catch (error: any) {
      alert('Error: ' + error.message);
    }
  };

  const getRoleBadgeColor = (role: UserRole) => {
    switch (role) {
      case 'Admin': return 'bg-error text-white';
      case 'Driver': return 'bg-primary text-white';
      case 'Parent': return 'bg-success text-white';
      default: return 'bg-gray-500 text-white';
    }
  };

  const handleToggleStatus = async (userId: string, currentStatus: string) => {
    const newStatus = currentStatus === 'Active' ? 'Inactive' : 'Active';
    await updateDoc(doc(db, 'Users', userId), { status: newStatus });
    loadUsers();
  };

  const handleDeleteUser = async (userId: string) => {
    if (confirm('Are you sure you want to delete this user?')) {
      await deleteDoc(doc(db, 'Users', userId));
      loadUsers();
      setShowPanel(false);
    }
  };

  const filteredUsers = users.filter(user =>
    user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    user.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-3xl font-semibold text-textPrimary">User Management</h1>
        <button onClick={() => setShowAddModal(true)} className="bg-primary text-white px-4 py-2 rounded-lg hover:bg-opacity-90 flex items-center gap-2">
          <Plus size={20} />
          Add New User
        </button>
      </div>

      <div className="bg-white rounded-lg shadow border border-border p-6 mb-6">
        <div className="flex flex-col md:flex-row gap-4 mb-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-textSecondary" size={20} />
            <input
              type="text"
              placeholder="Search by name, email, role..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </div>
          <button className="px-4 py-2 border border-border rounded-lg hover:bg-gray-50 flex items-center gap-2">
            <Filter size={20} />
            Filter
          </button>
          <button className="px-4 py-2 border border-border rounded-lg hover:bg-gray-50 flex items-center gap-2">
            <Download size={20} />
            Export
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-border">
              <tr>
                <th className="px-4 py-3 text-left"><input type="checkbox" /></th>
                <th className="px-4 py-3 text-left text-sm font-semibold text-textPrimary">Name</th>
                <th className="px-4 py-3 text-left text-sm font-semibold text-textPrimary">Email</th>
                <th className="px-4 py-3 text-left text-sm font-semibold text-textPrimary">Role</th>
                <th className="px-4 py-3 text-left text-sm font-semibold text-textPrimary">Status</th>
                <th className="px-4 py-3 text-left text-sm font-semibold text-textPrimary">Last Login</th>
                <th className="px-4 py-3 text-left text-sm font-semibold text-textPrimary">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredUsers.map((user) => (
                <tr key={user.id} className="border-b border-border hover:bg-gray-50">
                  <td className="px-4 py-3"><input type="checkbox" /></td>
                  <td className="px-4 py-3">
                    <button onClick={() => { setSelectedUser(user); setShowPanel(true); }} className="text-primary hover:underline font-medium">
                      {user.name}
                    </button>
                  </td>
                  <td className="px-4 py-3 text-textSecondary">{user.email}</td>
                  <td className="px-4 py-3">
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${getRoleBadgeColor(user.role)}`}>
                      {user.role}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <button onClick={() => handleToggleStatus(user.id, user.status)} className={`px-3 py-1 rounded-full text-xs font-medium ${user.status === 'Active' ? 'bg-green-100 text-success' : 'bg-gray-100 text-gray-600'}`}>
                      {user.status}
                    </button>
                  </td>
                  <td className="px-4 py-3 text-textSecondary text-sm">{user.lastLogin?.toLocaleDateString()}</td>
                  <td className="px-4 py-3">
                    <div className="flex gap-2">
                      <button className="p-1 hover:bg-gray-200 rounded"><Edit size={16} /></button>
                      <button onClick={() => handleDeleteUser(user.id)} className="p-1 hover:bg-red-100 rounded text-error"><Trash2 size={16} /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {showPanel && selectedUser && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex justify-end">
          <div className="bg-white w-full max-w-md h-full overflow-y-auto p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-semibold">User Details</h2>
              <button onClick={() => setShowPanel(false)}><X size={24} /></button>
            </div>

            <div className="space-y-4">
              <div className="flex items-center justify-center mb-6">
                <div className="w-20 h-20 bg-primary text-white rounded-full flex items-center justify-center text-3xl font-semibold">
                  {selectedUser.name.charAt(0).toUpperCase()}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-textPrimary mb-2">Name</label>
                <input type="text" value={selectedUser.name} className="w-full px-4 py-2 border border-border rounded-lg" />
              </div>

              <div>
                <label className="block text-sm font-medium text-textPrimary mb-2">Email</label>
                <input type="email" value={selectedUser.email} disabled className="w-full px-4 py-2 border border-border rounded-lg bg-gray-50" />
              </div>

              <div>
                <label className="block text-sm font-medium text-textPrimary mb-2">Phone</label>
                <input type="tel" value={selectedUser.phone || ''} className="w-full px-4 py-2 border border-border rounded-lg" />
              </div>

              <div>
                <label className="block text-sm font-medium text-textPrimary mb-2">Role</label>
                <select className="w-full px-4 py-2 border border-border rounded-lg">
                  <option value="Admin">Admin</option>
                  <option value="Driver">Driver</option>
                  <option value="Parent">Parent</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-textPrimary mb-2">Status</label>
                <button onClick={() => handleToggleStatus(selectedUser.id, selectedUser.status)} className={`px-4 py-2 rounded-lg ${selectedUser.status === 'Active' ? 'bg-success text-white' : 'bg-gray-500 text-white'}`}>
                  {selectedUser.status}
                </button>
              </div>

              <div className="pt-4 border-t border-border">
                <p className="text-sm text-textSecondary">Last Login: {selectedUser.lastLogin?.toLocaleString()}</p>
                <p className="text-sm text-textSecondary mt-2">Created: {selectedUser.createdAt?.toLocaleDateString()}</p>
              </div>

              <div className="flex gap-4 pt-4">
                <button className="flex-1 bg-primary text-white py-2 rounded-lg hover:bg-opacity-90">Save Changes</button>
                <button onClick={() => handleDeleteUser(selectedUser.id)} className="flex-1 bg-error text-white py-2 rounded-lg hover:bg-opacity-90">Delete User</button>
              </div>
            </div>
          </div>
        </div>
      )}

      {showAddModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center">
          <div className="bg-white rounded-lg p-6 w-full max-w-md">
            <h2 className="text-2xl font-semibold mb-4">Add New User</h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-textPrimary mb-2">Name</label>
                <input type="text" value={newUser.name} onChange={(e) => setNewUser({...newUser, name: e.target.value})} className="w-full px-4 py-2 border border-border rounded-lg" required />
              </div>
              <div>
                <label className="block text-sm font-medium text-textPrimary mb-2">Email</label>
                <input type="email" value={newUser.email} onChange={(e) => setNewUser({...newUser, email: e.target.value})} className="w-full px-4 py-2 border border-border rounded-lg" required />
              </div>
              <div>
                <label className="block text-sm font-medium text-textPrimary mb-2">Password</label>
                <input type="password" value={newUser.password} onChange={(e) => setNewUser({...newUser, password: e.target.value})} className="w-full px-4 py-2 border border-border rounded-lg" required />
              </div>
              <div>
                <label className="block text-sm font-medium text-textPrimary mb-2">Phone</label>
                <input type="tel" value={newUser.phone} onChange={(e) => setNewUser({...newUser, phone: e.target.value})} className="w-full px-4 py-2 border border-border rounded-lg" />
              </div>
              <div>
                <label className="block text-sm font-medium text-textPrimary mb-2">Role</label>
                <select value={newUser.role} onChange={(e) => setNewUser({...newUser, role: e.target.value as UserRole})} className="w-full px-4 py-2 border border-border rounded-lg">
                  <option value="Admin">Admin</option>
                  <option value="Driver">Driver</option>
                  <option value="Parent">Parent</option>
                </select>
              </div>
              <div className="flex gap-4 pt-4">
                <button onClick={handleAddUser} className="flex-1 bg-primary text-white py-2 rounded-lg hover:bg-opacity-90">Create User</button>
                <button onClick={() => setShowAddModal(false)} className="flex-1 bg-gray-500 text-white py-2 rounded-lg hover:bg-opacity-90">Cancel</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
