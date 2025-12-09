import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { ProtectedRoute } from './components/ProtectedRoute';
import { MainLayout } from './components/Layout/MainLayout';
import { Login } from './pages/Login';
import { Dashboard } from './pages/Dashboard';
import { Users } from './pages/Users';
import { Drivers } from './pages/Drivers';
import { Students } from './pages/Students';
import { Buses } from './pages/Buses';
import { BusRoutes } from './pages/Routes';
import { Stops } from './pages/Stops';
import { LiveTracking } from './pages/LiveTracking';
import { Notifications } from './pages/Notifications';
import { Reports } from './pages/Reports';
import { Settings } from './pages/Settings';
import { Profile } from './pages/Profile';

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/" element={<ProtectedRoute><MainLayout /></ProtectedRoute>}>
            <Route index element={<Navigate to="/dashboard" replace />} />
            <Route path="dashboard" element={<Dashboard />} />
            <Route path="users" element={<ProtectedRoute allowedRoles={['Admin']}><Users /></ProtectedRoute>} />
            <Route path="drivers" element={<ProtectedRoute allowedRoles={['Admin']}><Drivers /></ProtectedRoute>} />
            <Route path="students" element={<ProtectedRoute allowedRoles={['Admin']}><Students /></ProtectedRoute>} />
            <Route path="buses" element={<ProtectedRoute allowedRoles={['Admin']}><Buses /></ProtectedRoute>} />
            <Route path="routes" element={<ProtectedRoute allowedRoles={['Admin']}><BusRoutes /></ProtectedRoute>} />
            <Route path="stops" element={<ProtectedRoute allowedRoles={['Admin']}><Stops /></ProtectedRoute>} />
            <Route path="tracking" element={<ProtectedRoute allowedRoles={['Admin']}><LiveTracking /></ProtectedRoute>} />
            <Route path="notifications" element={<ProtectedRoute allowedRoles={['Admin']}><Notifications /></ProtectedRoute>} />
            <Route path="reports" element={<ProtectedRoute allowedRoles={['Admin']}><Reports /></ProtectedRoute>} />
            <Route path="settings" element={<ProtectedRoute allowedRoles={['Admin']}><Settings /></ProtectedRoute>} />
            <Route path="profile" element={<Profile />} />
          </Route>
          <Route path="*" element={<Navigate to="/dashboard" replace />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
