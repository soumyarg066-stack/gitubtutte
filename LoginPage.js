// ============================================================
// File: frontend/src/App.js
// Root component — sets up React Router routes
// ============================================================

import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';

// Styles
import './styles/global.css';

// User Pages
import HomePage from './pages/HomePage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import UploadPage from './pages/UploadPage';
import ScanResultPage from './pages/ScanResultPage';
import HistoryPage from './pages/HistoryPage';
import ReportPage from './pages/ReportPage';

// Admin Pages
import AdminLoginPage from './pages/AdminLoginPage';
import AdminDashboard from './pages/AdminDashboard';
import AdminMedia from './pages/AdminMedia';
import AdminReports from './pages/AdminReports';
import AdminLogs from './pages/AdminLogs';

// Common Components
import Navbar from './components/Common/Navbar';

// ============================================================
// Protected Route Wrappers
// ============================================================
const ProtectedUserRoute = ({ children }) => {
  const token = localStorage.getItem('userToken');
  return token ? children : <Navigate to="/login" replace />;
};

const ProtectedAdminRoute = ({ children }) => {
  const token = localStorage.getItem('adminToken');
  return token ? children : <Navigate to="/admin/login" replace />;
};

// ============================================================
// App Component
// ============================================================
function App() {
  return (
    <Router>
      <Routes>
        {/* Public user routes with navbar */}
        <Route path="/" element={<><Navbar /><HomePage /></>} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />

        {/* Protected user routes */}
        <Route path="/upload" element={
          <ProtectedUserRoute>
            <Navbar />
            <UploadPage />
          </ProtectedUserRoute>
        } />
        <Route path="/result/:id" element={
          <ProtectedUserRoute>
            <Navbar />
            <ScanResultPage />
          </ProtectedUserRoute>
        } />
        <Route path="/history" element={
          <ProtectedUserRoute>
            <Navbar />
            <HistoryPage />
          </ProtectedUserRoute>
        } />
        <Route path="/report" element={
          <ProtectedUserRoute>
            <Navbar />
            <ReportPage />
          </ProtectedUserRoute>
        } />

        {/* Admin routes — no user navbar */}
        <Route path="/admin/login" element={<AdminLoginPage />} />
        <Route path="/admin/dashboard" element={
          <ProtectedAdminRoute><AdminDashboard /></ProtectedAdminRoute>
        } />
        <Route path="/admin/media" element={
          <ProtectedAdminRoute><AdminMedia /></ProtectedAdminRoute>
        } />
        <Route path="/admin/reports" element={
          <ProtectedAdminRoute><AdminReports /></ProtectedAdminRoute>
        } />
        <Route path="/admin/logs" element={
          <ProtectedAdminRoute><AdminLogs /></ProtectedAdminRoute>
        } />

        {/* Fallback */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  );
}

export default App;
