// ============================================================
// File: frontend/src/pages/ReportPage.js
// Form to report fake/suspicious media content
// ============================================================

import React, { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import api from '../utils/api';

const REASONS = [
  { value: 'deepfake_face', label: '👤 Deepfake Face Swap' },
  { value: 'manipulated_background', label: '🖼️ Manipulated Background' },
  { value: 'ai_generated', label: '🤖 Fully AI Generated' },
  { value: 'doctored_video', label: '🎬 Doctored Video' },
  { value: 'false_identity', label: '🪪 False Identity' },
  { value: 'other', label: '❓ Other' },
];

const ReportPage = () => {
  const [searchParams] = useSearchParams();
  const mediaId = searchParams.get('media');

  const [form, setForm] = useState({
    media_id: mediaId || '',
    report_reason: '',
    description: '',
    source_url: ''
  });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.report_reason) { setError('Please select a reason for reporting.'); return; }

    setLoading(true);
    setError('');
    try {
      await api.post('/reports/submit', {
        ...form,
        media_id: form.media_id ? parseInt(form.media_id) : undefined
      });
      setSuccess(true);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to submit report.');
    } finally {
      setLoading(false);
    }
  };

  if (success) return (
    <div className="page">
      <div style={{ maxWidth: '500px', margin: '4rem auto', textAlign: 'center' }}>
        <div style={{ fontSize: '4rem', marginBottom: '1rem' }}>✅</div>
        <h2 style={{ marginBottom: '0.5rem' }}>Report Submitted!</h2>
        <p style={{ marginBottom: '2rem' }}>
          Thank you for helping keep the platform safe. Our team will review your report shortly.
        </p>
        <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
          <Link to="/upload" className="btn btn-primary">Upload & Scan</Link>
          <Link to="/history" className="btn btn-ghost">View History</Link>
        </div>
      </div>
    </div>
  );

  return (
    <div className="page">
      <div className="page-header">
        <h1>🚨 Report Fake Content</h1>
        <p>Submit a report for suspicious or manipulated media content</p>
      </div>

      <div style={{ maxWidth: '600px' }}>
        <div className="alert alert-warning" style={{ marginBottom: '1.5rem' }}>
          ⚠️ Only report content you genuinely believe is fake or manipulated. False reports may affect your account.
        </div>

        {error && <div className="alert alert-error">{error}</div>}

        <div className="card">
          <form onSubmit={handleSubmit}>
            {/* Media ID (pre-filled if coming from result page) */}
            <div className="form-group">
              <label>Media Scan ID (optional)</label>
              <input
                type="number"
                name="media_id"
                placeholder="Enter scan ID from your history"
                value={form.media_id}
                onChange={handleChange}
              />
            </div>

            {/* Reason */}
            <div className="form-group">
              <label>Reason for Report *</label>
              <select name="report_reason" value={form.report_reason} onChange={handleChange} required>
                <option value="">Select a reason...</option>
                {REASONS.map(r => (
                  <option key={r.value} value={r.value}>{r.label}</option>
                ))}
              </select>
            </div>

            {/* Source URL */}
            <div className="form-group">
              <label>Source URL (optional)</label>
              <input
                type="url"
                name="source_url"
                placeholder="https://example.com/fake-post"
                value={form.source_url}
                onChange={handleChange}
              />
            </div>

            {/* Description */}
            <div className="form-group">
              <label>Description</label>
              <textarea
                name="description"
                placeholder="Describe what makes you believe this content is fake or manipulated..."
                value={form.description}
                onChange={handleChange}
                rows={5}
              />
            </div>

            <div style={{ display: 'flex', gap: '1rem', marginTop: '0.5rem' }}>
              <button type="submit" className="btn btn-danger btn-lg" disabled={loading} style={{ flex: 1 }}>
                {loading ? 'Submitting...' : '🚨 Submit Report'}
              </button>
              <Link to="/history" className="btn btn-ghost">Cancel</Link>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ReportPage;
