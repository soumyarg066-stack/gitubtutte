// ============================================================
// File: frontend/src/pages/AdminLoginPage.js
// Secure admin login with separate JWT secret
// ============================================================

import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../utils/api';

const AdminLoginPage = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const res = await api.post('/auth/admin-login', form);
      localStorage.setItem('adminToken', res.data.token);
      localStorage.setItem('admin', JSON.stringify(res.data.admin));
      navigate('/admin/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Invalid admin credentials.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page" style={{
      background: 'radial-gradient(ellipse at 50% 0%, rgba(255,51,102,0.08) 0%, transparent 60%)'
    }}>
      <div className="auth-card" style={{ borderColor: 'rgba(255,51,102,0.2)' }}>
        {/* Logo */}
        <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
          <div style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>🛡️</div>
          <div className="auth-title" style={{ color: 'var(--red)' }}>ADMIN PORTAL</div>
          <div className="auth-subtitle">Authorized personnel only</div>
        </div>

        {error && <div className="alert alert-error">{error}</div>}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Admin Email</label>
            <input
              type="email"
              name="email"
              placeholder="admin@deepfake.com"
              value={form.email}
              onChange={handleChange}
              required
              autoComplete="off"
            />
          </div>

          <div className="form-group">
            <label>Password</label>
            <input
              type="password"
              name="password"
              placeholder="••••••••"
              value={form.password}
              onChange={handleChange}
              required
            />
          </div>

          <button
            type="submit"
            className="btn btn-danger"
            style={{ width: '100%', marginTop: '0.5rem' }}
            disabled={loading}
          >
            {loading ? 'Authenticating...' : '🔐 Access Admin Panel'}
          </button>
        </form>

        {/* Default credentials hint for demo */}
        <div style={{
          marginTop: '1.5rem',
          padding: '0.875rem',
          background: 'rgba(255,204,0,0.06)',
          border: '1px solid rgba(255,204,0,0.2)',
          borderRadius: 'var(--radius)',
          fontSize: '0.78rem',
          color: 'var(--text-muted)',
          fontFamily: 'var(--font-mono)'
        }}>
          <div style={{ color: 'var(--yellow)', fontWeight: 600, marginBottom: '0.25rem' }}>
            🎓 Demo Credentials
          </div>
          <div>Email: admin@deepfake.com</div>
          <div>Password: admin123</div>
        </div>

        <div style={{ marginTop: '1rem', textAlign: 'center' }}>
          <a href="/" style={{ color: 'var(--text-muted)', fontSize: '0.8rem' }}>
            ← Back to User Portal
          </a>
        </div>
      </div>
    </div>
  );
};

export default AdminLoginPage;
