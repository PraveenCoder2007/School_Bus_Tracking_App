import React, { useState } from 'react';
import { Plus, Search, Edit2, Trash2, User, Bus, MapPin } from 'lucide-react';

export const Students: React.FC = () => {
  const [students] = useState([
    { id: '1', name: 'Emma Wilson', class: '5', section: 'A', rollNo: '101', parent: 'Robert Wilson', bus: 'BUS-001', morningStop: 'Main Street', eveningStop: 'Park Avenue' },
    { id: '2', name: 'Oliver Brown', class: '6', section: 'B', rollNo: '102', parent: 'Lisa Brown', bus: 'BUS-002', morningStop: 'School Road', eveningStop: 'Oak Street' },
    { id: '3', name: 'Sophia Davis', class: '4', section: 'A', rollNo: '103', parent: 'James Davis', bus: 'BUS-001', morningStop: 'Main Street', eveningStop: 'Main Street' },
  ]);

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-semibold text-textPrimary">Student Management</h1>
        <button className="bg-primary text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-opacity-90">
          <Plus size={20} />
          Add Student
        </button>
      </div>

      <div className="bg-white rounded-lg shadow border border-border p-6 mb-6">
        <div className="flex gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-textSecondary" size={20} />
            <input
              type="text"
              placeholder="Search students..."
              className="w-full pl-10 pr-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </div>
          <select className="px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary">
            <option>All Classes</option>
            <option>Class 1</option>
            <option>Class 2</option>
            <option>Class 3</option>
          </select>
          <select className="px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary">
            <option>All Buses</option>
            <option>BUS-001</option>
            <option>BUS-002</option>
          </select>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow border border-border overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-50 border-b border-border">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-textSecondary uppercase">Student</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-textSecondary uppercase">Class</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-textSecondary uppercase">Parent</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-textSecondary uppercase">Bus</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-textSecondary uppercase">Stops</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-textSecondary uppercase">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {students.map((student) => (
              <tr key={student.id} className="hover:bg-gray-50">
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-primary text-white rounded-full flex items-center justify-center">
                      <User size={20} />
                    </div>
                    <div>
                      <p className="font-medium text-textPrimary">{student.name}</p>
                      <p className="text-sm text-textSecondary">Roll: {student.rollNo}</p>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4 text-textPrimary">{student.class}-{student.section}</td>
                <td className="px-6 py-4 text-textPrimary">{student.parent}</td>
                <td className="px-6 py-4">
                  <span className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm">{student.bus}</span>
                </td>
                <td className="px-6 py-4">
                  <div className="text-sm">
                    <p className="text-textSecondary">Morning: {student.morningStop}</p>
                    <p className="text-textSecondary">Evening: {student.eveningStop}</p>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <div className="flex gap-2">
                    <button className="p-2 text-primary hover:bg-blue-50 rounded">
                      <Edit2 size={16} />
                    </button>
                    <button className="p-2 text-error hover:bg-red-50 rounded">
                      <Trash2 size={16} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
