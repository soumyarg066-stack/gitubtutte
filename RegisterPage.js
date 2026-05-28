// ============================================================
// File: frontend/src/components/Admin/AdminSidebar.js
// Sidebar navigation for admin panel
// ============================================================

import React from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';

const AdminSidebar = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const admin = JSON.parse(localStorage.getItem('admin') || '{}');

  const handleLogout = () => {
    localStorage.removeItem('adminToken');
    localStorage.removeItem('admin');
    navigate('/admin/login');
  };

  const isActive = (path) => location.pathname === path ? 'active' : '';

  const navItems = [
    { path: '/admin/dashboard', icon: '📊', label: 'Dashboard' },
    { path: '/admin/media', icon: '🖼️', label: 'Media Manager' },
    { path: '/admin/reports', icon: '🚨', label: 'Reports' },
    { path: '/admin/logs', icon: '📋', label: 'Investigation Logs' },
  ];

  return (
    <aside className="sidebar">
      {/* Logo */}
      <div className="sidebar-logo">
        <div style={{
          fontFamily: 'var(--font-display)',
          fontSize: '0.9rem',
          fontWeight: 800,
          color: 'var(--red)',
          letterSpacing: '0.1em'
        }}>
          🛡️ ADMIN PANEL
        </div>
        <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '0.25rem' }}>
          DeepfakeDetect
        </div>
      </div>

      {/* Nav links */}
      <nav className="sidebar-nav">
        {navItems.map(item => (
          <Link
            key={item.path}
            to={item.path}
            className={`sidebar-link ${isActive(item.path)}`}
          >
            <span className="icon">{item.icon}</span>
            {item.label}
          </Link>
        ))}
      </nav>

      {/* Admin info & logout */}
      <div style={{ padding: '1rem 1.5rem', borderTop: '1px solid var(--border)' }}>
        <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: '0.75rem' }}>
          <div style={{ fontWeight: 600, color: 'var(--text-secondary)' }}>
            {admin.full_name || admin.username}
          </div>
          <div style={{ fontFamily: 'var(--font-mono)' }}>{admin.role}</div>
        </div>
        <button className="btn btn-ghost btn-sm" onClick={handleLogout} style={{ width: '100%' }}>
          ← Logout
        </button>
      </div>
    </aside>
  );
};

export default AdminSidebar;
