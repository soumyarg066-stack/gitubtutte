// ============================================================
// File: frontend/src/pages/ScanResultPage.js
// Displays full AI scan result for a specific upload
// ============================================================

import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import api from '../utils/api';
import ScoreGauge from '../components/User/ScoreGauge';

const ScanResultPage = () => {
  const { id } = useParams();
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchResult = async () => {
      try {
        const res = await api.get(`/media/${id}`);
        setResult(res.data.data);
      } catch (err) {
        setError(err.response?.data?.message || 'Failed to load scan result.');
      } finally {
        setLoading(false);
      }
    };
    fetchResult();
  }, [id]);

  if (loading) return (
    <div className="page">
      <div className="loading-overlay">
        <div className="spinner" />
        <p>Loading scan result...</p>
      </div>
    </div>
  );

  if (error) return (
    <div className="page">
      <div className="alert alert-error">{error}</div>
      <Link to="/upload" className="btn btn-primary">← Back to Upload</Link>
    </div>
  );

  if (!result) return null;

  const metadata = typeof result.metadata_analysis === 'string'
    ? JSON.parse(result.metadata_analysis)
    : result.metadata_analysis;

  const pixels = typeof result.pixel_analysis === 'string'
    ? JSON.parse(result.pixel_analysis)
    : result.pixel_analysis;

  const frames = result.frame_analysis
    ? (typeof result.frame_analysis === 'string' ? JSON.parse(result.frame_analysis) : result.frame_analysis)
    : null;

  const formatFileSize = (bytes) => {
    if (!bytes) return 'N/A';
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB';
    return (bytes / (1024 * 1024)).toFixed(1) + ' MB';
  };

  return (
    <div className="page">
      {/* Header */}
      <div className="page-header">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '1rem' }}>
          <div>
            <h1>Scan Report</h1>
            <p style={{ fontFamily: 'var(--font-mono)', fontSize: '0.8rem' }}>
              Media ID: #{id} • {result.file_type?.toUpperCase()} •
              Scanned: {new Date(result.scanned_at).toLocaleString()}
            </p>
          </div>
          <div style={{ display: 'flex', gap: '0.75rem' }}>
            <Link to="/upload" className="btn btn-ghost btn-sm">↑ New Scan</Link>
            <Link to="/history" className="btn btn-ghost btn-sm">📜 History</Link>
            <Link to={`/report?media=${id}`} className="btn btn-danger btn-sm">🚨 Report</Link>
          </div>
        </div>
      </div>

      {/* Main result grid */}
      <div className="result-grid">
        {/* LEFT: Score gauge */}
        <div className="card" style={{ textAlign: 'center', padding: '2rem 1.5rem' }}>
          <ScoreGauge
            score={result.authenticity_score}
            riskLevel={result.risk_level}
          />

          <div style={{ marginTop: '1.5rem', borderTop: '1px solid var(--border)', paddingTop: '1rem' }}>
            <div className="analysis-row">
              <span className="analysis-key">Verdict</span>
              <span className={`badge ${result.is_fake ? 'badge-high_risk' : 'badge-safe'}`}>
                {result.is_fake ? '🚨 FAKE' : '✅ AUTHENTIC'}
              </span>
            </div>
            <div className="analysis-row">
              <span className="analysis-key">Risk Level</span>
              <span className={`badge badge-${result.risk_level}`}>{result.risk_level?.replace('_', ' ').toUpperCase()}</span>
            </div>
            <div className="analysis-row">
              <span className="analysis-key">Confidence</span>
              <span className="analysis-val">{result.confidence_level?.toUpperCase()}</span>
            </div>
            <div className="analysis-row">
              <span className="analysis-key">Scan Time</span>
              <span className="analysis-val">{result.scan_duration_ms}ms</span>
            </div>
          </div>
        </div>

        {/* RIGHT: Detailed analysis */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
          {/* File info */}
          <div className="card">
            <h3 style={{ marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              📄 File Information
            </h3>
            <div className="analysis-row">
              <span className="analysis-key">Filename</span>
              <span className="analysis-val" style={{ wordBreak: 'break-all' }}>{result.original_filename}</span>
            </div>
            <div className="analysis-row">
              <span className="analysis-key">File Type</span>
              <span className="analysis-val">{result.mime_type}</span>
            </div>
            <div className="analysis-row">
              <span className="analysis-key">File Size</span>
              <span className="analysis-val">{formatFileSize(result.file_size)}</span>
            </div>
            <div className="analysis-row">
              <span className="analysis-key">Method</span>
              <span className="analysis-val" style={{ fontFamily: 'var(--font-mono)', fontSize: '0.8rem' }}>
                {result.detection_method}
              </span>
            </div>
          </div>

          {/* Metadata Analysis */}
          {metadata && (
            <div className="card">
              <h3 style={{ marginBottom: '1rem' }}>🔬 Metadata Analysis</h3>
              {Object.entries(metadata).map(([key, val]) => (
                <div className="analysis-row" key={key}>
                  <span className="analysis-key">{key.replace(/_/g, ' ')}</span>
                  <span className={`analysis-val ${
                    val === 'suspicious' || val === 'mismatch' || val === 'invalid'
                      ? 'badge badge-suspicious'
                      : val === 'passed' || val === 'valid' || val === 'consistent'
                        ? 'badge badge-safe'
                        : ''
                  }`}>{String(val)}</span>
                </div>
              ))}
            </div>
          )}

          {/* Pixel Analysis */}
          {pixels && (
            <div className="card">
              <h3 style={{ marginBottom: '1rem' }}>🖼️ Pixel-Level Analysis</h3>
              {Object.entries(pixels).map(([key, val]) => (
                <div className="analysis-row" key={key}>
                  <span className="analysis-key">{key.replace(/_/g, ' ')}</span>
                  <span className="analysis-val">{String(val)}</span>
                </div>
              ))}
            </div>
          )}

          {/* Frame Analysis (video only) */}
          {frames && (
            <div className="card" style={{ borderColor: 'rgba(255,51,102,0.3)' }}>
              <h3 style={{ marginBottom: '1rem', color: 'var(--red)' }}>🎬 Video Frame Analysis</h3>
              {Object.entries(frames).map(([key, val]) => (
                <div className="analysis-row" key={key}>
                  <span className="analysis-key">{key.replace(/_/g, ' ')}</span>
                  <span className="analysis-val">{String(val)}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Recommendation banner */}
      <div className="card" style={{
        marginTop: '1.5rem',
        borderColor: result.is_fake ? 'rgba(255,51,102,0.4)' : 'rgba(0,255,136,0.3)',
        background: result.is_fake ? 'rgba(255,51,102,0.05)' : 'rgba(0,255,136,0.05)'
      }}>
        <h3 style={{ marginBottom: '0.5rem', color: result.is_fake ? 'var(--red)' : 'var(--green)' }}>
          {result.is_fake ? '🚨 Warning: Potential Deepfake Detected' : '✅ Media Appears Authentic'}
        </h3>
        <p style={{ fontSize: '0.9rem' }}>
          {result.is_fake
            ? `This media shows strong signs of AI manipulation with ${result.authenticity_score?.toFixed(0)}% authenticity score. Do not share this content as genuine. Consider reporting it using the button above.`
            : `This media has passed our authenticity checks with a ${result.authenticity_score?.toFixed(0)}% authenticity score. While no detection system is perfect, this media does not show significant signs of deepfake manipulation.`
          }
        </p>
      </div>
    </div>
  );
};

export default ScanResultPage;
