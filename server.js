// ============================================================
// File: frontend/src/pages/AdminReports.js
// Admin view and management of user-submitted fake reports
// ============================================================

import React, { useState, useEffect, useCallback } from 'react';
import AdminSidebar from '../components/Admin/AdminSidebar';
import api from '../utils/api';

const STATUS_OPTIONS = ['pending', 'under_review', 'resolved', 'dismissed'];

const AdminReports = () => {
  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('');
  const [updating, setUpdating] = useState(null);
  const [message, setMessage] = useState({ text: '', type: '' });
  const [selectedReport, setSelectedReport] = useState(null);
  const [notes, setNotes] = useState('');

  const fetchReports = useCallback(async () => {
    setLoading(true);
    try {
      const url = filter ? `/reports/all?status=${filter}` : '/reports/all';
      const res = await api.get(url);
      setReports(res.data.data);
    } catch (err) {
      console.error('Fetch reports error:', err);
    } finally {
      setLoading(false);
    }
  }, [filter]);

  useEffect(() => { fetchReports(); }, [fetchReports]);

  const handleUpdateStatus = async (reportId, newStatus) => {
    setUpdating(reportId);
    try {
      await api.put(`/reports/${reportId}/status`, { status: newStatus, notes });
      setMessage({ text: `Report #${reportId} marked as "${newStatus}"`, type: 'success' });
      setSelectedReport(null);
      setNotes('');
      fetchReports(); // refresh list
    } catch (err) {
      setMessage({ text: 'Failed to update report status.', type: 'error' });
    } finally {
      setUpdating(null);
      setTimeout(() => setMessage({ text: '', type: '' }), 3000);
    }
  };

  const formatDate = (d) => new Date(d).toLocaleDateString('en-IN', {
    day: 'numeric', month: 'short', year: '2-digit', hour: '2-digit', minute: '2-digit'
  });

  const reasonLabel = (r) => ({
    deepfake_face: '👤 Deepfake Face',
    manipulated_background: '🖼️ Edited BG',
    ai_generated: '🤖 AI Generated',
    doctored_video: '🎬 Doctored Video',
    false_identity: '🪪 False Identity',
    other: '❓ Other'
  }[r] || r);

  return (
    <div className="admin-layout">
      <AdminSidebar />

      <main className="admin-content">
        <div style={{ marginBottom: '1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
          <div>
            <h1 style={{ fontSize: '1.6rem', marginBottom: '0.15rem' }}>Fake Content Reports</h1>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>Review and action user-submitted reports</p>
          </div>

          {/* Status filter buttons */}
          <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
            {['', ...STATUS_OPTIONS].map(s => (
              <button
                key={s}
                className={`btn btn-sm ${filter === s ? 'btn-primary' : 'btn-ghost'}`}
                onClick={() => setFilter(s)}
              >
                {s === '' ? 'All' : s.replace('_', ' ')}
              </button>
            ))}
          </div>
        </div>

        {message.text && (
          <div className={`alert alert-${message.type === 'success' ? 'success' : 'error'}`} style={{ marginBottom: '1rem' }}>
            {message.text}
          </div>
        )}

        {/* Update status modal (inline) */}
        {selectedReport && (
          <div style={{
            position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.7)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            zIndex: 1000
          }}>
            <div className="card" style={{ width: '480px', maxWidth: '90vw' }}>
              <h3 style={{ marginBottom: '1rem' }}>Update Report #{selectedReport.id}</h3>
              <div className="form-group">
                <label>Investigation Notes</label>
                <textarea
                  value={notes}
                  onChange={e => setNotes(e.target.value)}
                  placeholder="Add notes about your investigation findings..."
                  rows={4}
                />
              </div>
              <p style={{ fontSize: '0.85rem', marginBottom: '1rem' }}>Change status to:</p>
              <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '1.25rem' }}>
                {STATUS_OPTIONS.map(s => (
                  <button
                    key={s}
                    className="btn btn-ghost btn-sm"
                    onClick={() => handleUpdateStatus(selectedReport.id, s)}
                    disabled={updating === selectedReport.id}
                  >
                    {s.replace('_', ' ')}
                  </button>
                ))}
              </div>
              <button className="btn btn-ghost btn-sm" onClick={() => { setSelectedReport(null); setNotes(''); }}>
                Cancel
              </button>
            </div>
          </div>
        )}

        {loading ? (
          <div className="loading-overlay"><div className="spinner" /><p>Loading reports...</p></div>
        ) : reports.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">✅</div>
            <h3>No reports found</h3>
            <p>No reports match the current filter</p>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            {reports.map((report) => (
              <div key={report.id} className="card" style={{
                borderLeft: `3px solid ${
                  report.report_status === 'pending' ? 'var(--red)'
                  : report.report_status === 'under_review' ? 'var(--orange)'
                  : report.report_status === 'resolved' ? 'var(--green)'
                  : 'var(--text-muted)'
                }`
              }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '0.75rem' }}>
                  <div style={{ flex: 1 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.5rem', flexWrap: 'wrap' }}>
                      <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                        #{report.id}
                      </span>
                      <span className={`badge badge-${report.report_status}`}>
                        {report.report_status?.replace('_', ' ')}
                      </span>
                      <span style={{
                        background: 'rgba(0,212,255,0.1)',
                        color: 'var(--cyan)',
                        border: '1px solid rgba(0,212,255,0.2)',
                        padding: '0.15rem 0.5rem',
                        borderRadius: '4px',
                        fontSize: '0.75rem'
                      }}>
                        {reasonLabel(report.report_reason)}
                      </span>
                    </div>

                    <div style={{ fontSize: '0.875rem', color: 'var(--text-primary)', marginBottom: '0.4rem' }}>
                      {report.description || <em style={{ color: 'var(--text-muted)' }}>No description provided</em>}
                    </div>

                    <div style={{ display: 'flex', gap: '1.5rem', fontSize: '0.78rem', color: 'var(--text-muted)', flexWrap: 'wrap' }}>
                      <span>👤 <strong style={{ color: 'var(--text-secondary)' }}>{report.reported_by}</strong></span>
                      {report.original_filename && (
                        <span>📄 {report.original_filename}</span>
                      )}
                      {report.source_url && (
                        <a href={report.source_url} target="_blank" rel="noreferrer" style={{ color: 'var(--cyan)', fontSize: '0.78rem' }}>
                          🔗 Source URL
                        </a>
                      )}
                      <span>🕐 {formatDate(report.created_at)}</span>
                    </div>
                  </div>

                  {/* Action button */}
                  <button
                    className="btn btn-outline btn-sm"
                    onClick={() => setSelectedReport(report)}
                    style={{ flexShrink: 0 }}
                  >
                    Update Status
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
};

export default AdminReports;
