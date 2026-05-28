// ============================================================
// File: frontend/src/pages/AdminLogs.js
// Investigation audit log — all admin actions recorded
// ============================================================

import React, { useState, useEffect } from 'react';
import AdminSidebar from '../components/Admin/AdminSidebar';
import api from '../utils/api';

const ACTION_COLORS = {
  reviewed:  'var(--cyan)',
  flagged:   'var(--red)',
  cleared:   'var(--green)',
  deleted:   'var(--red)',
  escalated: 'var(--orange)'
};

const ACTION_ICONS = {
  reviewed:  '🔍',
  flagged:   '🚩',
  cleared:   '✅',
  deleted:   '🗑️',
  escalated: '⬆️'
};

const AdminLogs = () => {
  const [logs, setLogs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchLogs = async () => {
      try {
        const res = await api.get('/admin/logs');
        setLogs(res.data.data);
      } catch (err) {
        console.error('Fetch logs error:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchLogs();
  }, []);

  const formatDate = (d) => new Date(d).toLocaleString('en-IN', {
    day: 'numeric', month: 'short', year: '2-digit',
    hour: '2-digit', minute: '2-digit', second: '2-digit'
  });

  return (
    <div className="admin-layout">
      <AdminSidebar />

      <main className="admin-content">
        <div style={{ marginBottom: '2rem' }}>
          <h1 style={{ fontSize: '1.6rem', marginBottom: '0.15rem' }}>Investigation Logs</h1>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>
            Full audit trail of all admin actions — last 100 entries
          </p>
        </div>

        {loading ? (
          <div className="loading-overlay"><div className="spinner" /><p>Loading logs...</p></div>
        ) : logs.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">📋</div>
            <h3>No logs yet</h3>
            <p>Admin actions will appear here</p>
          </div>
        ) : (
          <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
            <table className="data-table">
              <thead>
                <tr>
                  <th>#</th>
                  <th>Action</th>
                  <th>Admin</th>
                  <th>Media File</th>
                  <th>Notes</th>
                  <th>Status Change</th>
                  <th>Timestamp</th>
                </tr>
              </thead>
              <tbody>
                {logs.map((log) => (
                  <tr key={log.id}>
                    <td style={{ fontFamily: 'var(--font-mono)', color: 'var(--text-muted)', fontSize: '0.8rem' }}>
                      #{log.id}
                    </td>
                    <td>
                      <span style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '0.35rem',
                        fontWeight: 600,
                        fontSize: '0.85rem',
                        color: ACTION_COLORS[log.action] || 'var(--text-primary)'
                      }}>
                        {ACTION_ICONS[log.action]} {log.action}
                      </span>
                    </td>
                    <td style={{ color: 'var(--cyan)', fontSize: '0.85rem' }}>
                      @{log.admin_name}
                    </td>
                    <td style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      {log.original_filename ? (
                        <span title={log.original_filename}>
                          {log.original_filename.length > 25
                            ? log.original_filename.substring(0, 25) + '...'
                            : log.original_filename}
                        </span>
                      ) : (
                        <span style={{ color: 'var(--text-muted)' }}>—</span>
                      )}
                    </td>
                    <td style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', maxWidth: '200px' }}>
                      {log.notes || <span style={{ color: 'var(--text-muted)' }}>—</span>}
                    </td>
                    <td>
                      {log.previous_status && log.new_status ? (
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', fontSize: '0.75rem' }}>
                          <span style={{ color: 'var(--text-muted)' }}>{log.previous_status}</span>
                          <span style={{ color: 'var(--cyan)' }}>→</span>
                          <span style={{ color: 'var(--text-primary)', fontWeight: 600 }}>{log.new_status}</span>
                        </div>
                      ) : (
                        <span style={{ color: 'var(--text-muted)', fontSize: '0.8rem' }}>—</span>
                      )}
                    </td>
                    <td style={{ fontSize: '0.78rem', color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>
                      {formatDate(log.created_at)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </main>
    </div>
  );
};

export default AdminLogs;
