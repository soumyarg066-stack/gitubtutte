// ============================================================
// File: frontend/src/pages/AdminDashboard.js
// Admin dashboard with stats cards and charts
// ============================================================

import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import AdminSidebar from '../components/Admin/AdminSidebar';
import api from '../utils/api';

// Simple bar chart using pure CSS/SVG (no external chart lib required)
const MiniBarChart = ({ data }) => {
  if (!data || data.length === 0) return <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>No data available</p>;

  const max = Math.max(...data.map(d => d.count), 1);

  return (
    <div style={{ display: 'flex', alignItems: 'flex-end', gap: '6px', height: '80px', marginTop: '0.5rem' }}>
      {data.map((item, i) => (
        <div key={i} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '4px' }}>
          <div
            title={`${item.date}: ${item.count} uploads`}
            style={{
              width: '100%',
              height: `${(item.count / max) * 70}px`,
              background: 'linear-gradient(180deg, var(--cyan), var(--cyan-dim))',
              borderRadius: '3px 3px 0 0',
              minHeight: '4px',
              transition: 'height 0.5s ease'
            }}
          />
          <div style={{ fontSize: '0.6rem', color: 'var(--text-muted)', transform: 'rotate(-45deg)' }}>
            {item.date?.slice(5)}
          </div>
        </div>
      ))}
    </div>
  );
};

// Donut chart using SVG
const DonutChart = ({ data }) => {
  if (!data || data.length === 0) return null;

  const colorMap = { safe: '#00ff88', suspicious: '#ffcc00', high_risk: '#ff3366' };
  const total = data.reduce((s, d) => s + d.count, 0);
  let cumulative = 0;

  const polarToCartesian = (cx, cy, r, deg) => {
    const rad = ((deg - 90) * Math.PI) / 180;
    return { x: cx + r * Math.cos(rad), y: cy + r * Math.sin(rad) };
  };

  const describeArc = (cx, cy, r, startDeg, endDeg) => {
    const s = polarToCartesian(cx, cy, r, startDeg);
    const e = polarToCartesian(cx, cy, r, endDeg);
    const large = endDeg - startDeg > 180 ? 1 : 0;
    return `M ${s.x} ${s.y} A ${r} ${r} 0 ${large} 1 ${e.x} ${e.y}`;
  };

  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
      <svg width="100" height="100" viewBox="0 0 100 100">
        {data.map((item, i) => {
          const pct = item.count / total;
          const start = cumulative * 360;
          cumulative += pct;
          const end = cumulative * 360;
          if (pct === 0) return null;
          return (
            <path
              key={i}
              d={describeArc(50, 50, 38, start, end)}
              fill="none"
              stroke={colorMap[item.risk_level] || '#8899bb'}
              strokeWidth="16"
              strokeLinecap="butt"
            />
          );
        })}
        <circle cx="50" cy="50" r="22" fill="var(--bg-card)" />
        <text x="50" y="54" textAnchor="middle" fill="var(--text-primary)" fontSize="11" fontFamily="var(--font-display)">
          {total}
        </text>
      </svg>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
        {data.map((item, i) => (
          <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.8rem' }}>
            <div style={{ width: '10px', height: '10px', borderRadius: '2px', background: colorMap[item.risk_level] || '#8899bb' }} />
            <span style={{ color: 'var(--text-secondary)' }}>
              {item.risk_level?.replace('_', ' ')}:
            </span>
            <span style={{ color: 'var(--text-primary)', fontWeight: 600 }}>{item.count}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

const AdminDashboard = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const res = await api.get('/admin/dashboard');
        setStats(res.data.data);
      } catch (err) {
        console.error('Dashboard fetch error:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, []);

  const statCards = stats ? [
    { icon: '📁', label: 'Total Uploads', value: stats.stats.totalMedia, color: 'var(--cyan)' },
    { icon: '🚨', label: 'Fakes Detected', value: stats.stats.totalFakes, color: 'var(--red)' },
    { icon: '👥', label: 'Registered Users', value: stats.stats.totalUsers, color: 'var(--green)' },
    { icon: '📋', label: 'Total Reports', value: stats.stats.totalReports, color: 'var(--yellow)' },
    { icon: '⏳', label: 'Pending Reports', value: stats.stats.pendingReports, color: 'var(--orange)' },
    { icon: '⚠️', label: 'High Risk Media', value: stats.stats.highRisk, color: 'var(--red)' },
  ] : [];

  return (
    <div className="admin-layout">
      <AdminSidebar />

      <main className="admin-content">
        {/* Header */}
        <div style={{ marginBottom: '2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <h1 style={{ fontSize: '1.6rem', marginBottom: '0.25rem' }}>Dashboard</h1>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>
              System overview — {new Date().toLocaleDateString('en-IN', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
            </p>
          </div>
          <Link to="/admin/media" className="btn btn-primary btn-sm">View All Media</Link>
        </div>

        {loading ? (
          <div className="loading-overlay"><div className="spinner" /><p>Loading dashboard...</p></div>
        ) : (
          <>
            {/* Stats Cards */}
            <div className="stats-grid" style={{ marginBottom: '2rem' }}>
              {statCards.map((card) => (
                <div key={card.label} className="stat-card">
                  <div className="stat-icon">{card.icon}</div>
                  <div className="stat-value" style={{ color: card.color }}>{card.value}</div>
                  <div className="stat-label">{card.label}</div>
                </div>
              ))}
            </div>

            {/* Charts Row */}
            <div className="two-col" style={{ marginBottom: '2rem' }}>
              {/* Uploads chart */}
              <div className="card">
                <h3 style={{ marginBottom: '0.25rem' }}>📈 Uploads (Last 7 Days)</h3>
                <p style={{ fontSize: '0.8rem', marginBottom: '1rem' }}>Daily media upload activity</p>
                <MiniBarChart data={stats?.recentUploads} />
              </div>

              {/* Risk Distribution */}
              <div className="card">
                <h3 style={{ marginBottom: '0.25rem' }}>🎯 Risk Distribution</h3>
                <p style={{ fontSize: '0.8rem', marginBottom: '1rem' }}>Breakdown by risk level</p>
                <DonutChart data={stats?.riskDistribution} />
              </div>
            </div>

            {/* Quick Actions */}
            <div className="card">
              <h3 style={{ marginBottom: '1.25rem' }}>⚡ Quick Actions</h3>
              <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
                <Link to="/admin/reports" className="btn btn-danger btn-sm">
                  🚨 Review Reports ({stats?.stats.pendingReports} pending)
                </Link>
                <Link to="/admin/media" className="btn btn-outline btn-sm">
                  🖼️ Manage Media
                </Link>
                <Link to="/admin/logs" className="btn btn-ghost btn-sm">
                  📋 View Audit Logs
                </Link>
              </div>
            </div>
          </>
        )}
      </main>
    </div>
  );
};

export default AdminDashboard;
