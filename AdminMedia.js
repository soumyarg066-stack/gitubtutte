// ============================================================
// File: frontend/src/components/Common/Navbar.js
// Top navigation bar for user-facing pages
// ============================================================

import React from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';

const Navbar = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const user = JSON.parse(localStorage.getItem('user') || 'null');
  const isLoggedIn = !!localStorage.getItem('userToken');

  const handleLogout = () => {
    localStorage.removeItem('userToken');
    localStorage.removeItem('user');
    navigate('/login');
  };

  const isActive = (path) => location.pathname === path ? 'active' : '';

  return (
    <nav className="navbar">
      {/* Brand */}
      <Link to="/" className="navbar-brand">
        🔍 DEEPFAKE<span style={{ color: '#fff' }}>DETECT</span>
      </Link>

      {/* Navigation Links */}
      <div className="navbar-links">
        <Link to="/" className={`nav-link ${isActive('/')}`}>Home</Link>

        {isLoggedIn && (
          <>
            <Link to="/upload" className={`nav-link ${isActive('/upload')}`}>↑ Upload & Scan</Link>
            <Link to="/history" className={`nav-link ${isActive('/history')}`}>History</Link>
            <Link to="/report" className={`nav-link ${isActive('/report')}`}>Report Fake</Link>
          </>
        )}

        {isLoggedIn ? (
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginLeft: '0.5rem' }}>
            <span style={{ color: 'var(--text-muted)', fontSize: '0.8rem' }}>
              👤 {user?.username}
            </span>
            <button className="btn btn-ghost btn-sm" onClick={handleLogout}>Logout</button>
          </div>
        ) : (
          <div style={{ display: 'flex', gap: '0.5rem', marginLeft: '0.5rem' }}>
            <Link to="/login" className="btn btn-ghost btn-sm">Login</Link>
            <Link to="/register" className="btn btn-primary btn-sm">Register</Link>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
