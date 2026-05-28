// ============================================================
// File: frontend/src/pages/RegisterPage.js
// User registration form
// ============================================================

import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../utils/api';

const RegisterPage = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState({ username: '', email: '', password: '', full_name: '' });
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: '' });
  };

  const validate = () => {
    const errs = {};
    if (!form.username || form.username.length < 3) errs.username = 'Username must be at least 3 characters';
    if (!form.email) errs.email = 'Email is required';
    if (!form.password || form.password.length < 6) errs.password = 'Password must be at least 6 characters';
    return errs;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) { setErrors(errs); return; }

    setServerError('');
    setLoading(true);
    try {
      const res = await api.post('/auth/register', form);
      localStorage.setItem('userToken', res.data.token);
      localStorage.setItem('user', JSON.stringify(res.data.user));
      navigate('/upload');
    } catch (err) {
      setServerError(err.response?.data?.message || 'Registration failed.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <div className="auth-title">⚡ CREATE ACCOUNT</div>
        <div className="auth-subtitle">Join DeepfakeDetect — it's free</div>

        {serverError && <div className="alert alert-error">{serverError}</div>}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Full Name</label>
            <input
              type="text" name="full_name" placeholder="John Doe"
              value={form.full_name} onChange={handleChange}
            />
          </div>
          <div className="form-group">
            <label>Username *</label>
            <input
              type="text" name="username" placeholder="johndoe"
              value={form.username} onChange={handleChange} required
            />
            {errors.username && <span className="error-msg">{errors.username}</span>}
          </div>
          <div className="form-group">
            <label>Email Address *</label>
            <input
              type="email" name="email" placeholder="you@example.com"
              value={form.email} onChange={handleChange} required
            />
            {errors.email && <span className="error-msg">{errors.email}</span>}
          </div>
          <div className="form-group">
            <label>Password *</label>
            <input
              type="password" name="password" placeholder="Min. 6 characters"
              value={form.password} onChange={handleChange} required
            />
            {errors.password && <span className="error-msg">{errors.password}</span>}
          </div>
          <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: '0.5rem' }} disabled={loading}>
            {loading ? 'Creating account...' : 'Create Account →'}
          </button>
        </form>

        <div className="auth-divider">Already have an account?</div>
        <Link to="/login" className="btn btn-ghost" style={{ width: '100%', justifyContent: 'center' }}>
          Sign In
        </Link>
      </div>
    </div>
  );
};

export default RegisterPage;
