// ============================================================
// File: frontend/src/pages/UploadPage.js
// File upload page with drag-and-drop and real-time scanning
// ============================================================

import React, { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../utils/api';

const UploadPage = () => {
  const navigate = useNavigate();
  const fileInputRef = useRef(null);
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [dragOver, setDragOver] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [scanStage, setScanStage] = useState('');
  const [error, setError] = useState('');
  const [progress, setProgress] = useState(0);

  const ALLOWED_TYPES = [
    'image/jpeg', 'image/png', 'image/gif', 'image/webp',
    'video/mp4', 'video/mpeg', 'video/quicktime', 'video/x-msvideo'
  ];

  // Handle file selection (from input or drag)
  const processFile = (selectedFile) => {
    if (!selectedFile) return;
    if (!ALLOWED_TYPES.includes(selectedFile.type)) {
      setError('Unsupported file type. Please upload an image (JPEG, PNG, WebP) or video (MP4, MOV).');
      return;
    }
    if (selectedFile.size > 50 * 1024 * 1024) {
      setError('File too large. Maximum size is 50MB.');
      return;
    }

    setError('');
    setFile(selectedFile);

    // Generate preview for images
    if (selectedFile.type.startsWith('image/')) {
      const reader = new FileReader();
      reader.onload = (e) => setPreview(e.target.result);
      reader.readAsDataURL(selectedFile);
    } else {
      setPreview(null); // No preview for videos
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setDragOver(false);
    const dropped = e.dataTransfer.files[0];
    processFile(dropped);
  };

  const handleInputChange = (e) => processFile(e.target.files[0]);

  // Simulate scan progress stages
  const simulateScanProgress = async () => {
    const stages = [
      { msg: '🔍 Reading file metadata...', pct: 20 },
      { msg: '🖼️ Analyzing pixel patterns...', pct: 45 },
      { msg: '🧠 Running AI detection model...', pct: 70 },
      { msg: '📊 Generating authenticity report...', pct: 90 },
      { msg: '✅ Scan complete!', pct: 100 },
    ];

    for (const stage of stages) {
      setScanStage(stage.msg);
      setProgress(stage.pct);
      await new Promise(r => setTimeout(r, 600));
    }
  };

  const handleUpload = async () => {
    if (!file) { setError('Please select a file first.'); return; }

    setUploading(true);
    setError('');

    // Start visual progress simulation in parallel
    simulateScanProgress();

    try {
      const formData = new FormData();
      formData.append('media', file);

      const res = await api.post('/media/upload', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });

      // Navigate to result page with media ID
      setTimeout(() => {
        navigate(`/result/${res.data.data.mediaId}`);
      }, 800);

    } catch (err) {
      setError(err.response?.data?.message || 'Upload failed. Please try again.');
      setUploading(false);
      setProgress(0);
      setScanStage('');
    }
  };

  const formatBytes = (bytes) => {
    if (bytes < 1024) return bytes + ' B';
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB';
    return (bytes / (1024 * 1024)).toFixed(1) + ' MB';
  };

  return (
    <div className="page">
      <div className="page-header">
        <h1>Upload & Scan Media</h1>
        <p>Upload an image or video to check for deepfakes and manipulation</p>
      </div>

      <div style={{ maxWidth: '700px', margin: '0 auto' }}>
        {/* Upload Zone */}
        <div
          className={`upload-zone ${dragOver ? 'drag-over' : ''}`}
          onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
          onDragLeave={() => setDragOver(false)}
          onDrop={handleDrop}
          onClick={() => !file && fileInputRef.current.click()}
        >
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*,video/*"
            onChange={handleInputChange}
          />

          {file ? (
            <div>
              {/* Image preview */}
              {preview && (
                <img
                  src={preview}
                  alt="Preview"
                  style={{
                    maxWidth: '100%',
                    maxHeight: '300px',
                    borderRadius: '8px',
                    marginBottom: '1rem',
                    border: '1px solid var(--border)'
                  }}
                />
              )}

              {/* File info */}
              <div style={{
                background: 'var(--bg-card)',
                border: '1px solid var(--border)',
                borderRadius: '8px',
                padding: '1rem',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                marginBottom: '1rem'
              }}>
                <div>
                  <div style={{ fontWeight: 600, color: 'var(--text-primary)', marginBottom: '0.25rem' }}>
                    {file.name.length > 40 ? file.name.substring(0, 40) + '...' : file.name}
                  </div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>
                    {file.type} • {formatBytes(file.size)}
                  </div>
                </div>
                <button
                  className="btn btn-ghost btn-sm"
                  onClick={(e) => { e.stopPropagation(); setFile(null); setPreview(null); setError(''); }}
                >
                  ✕ Remove
                </button>
              </div>

              <p style={{ fontSize: '0.85rem' }}>Click "Scan File" below to start analysis</p>
            </div>
          ) : (
            <div>
              <div className="upload-icon">📤</div>
              <h3>Drag & Drop your file here</h3>
              <p style={{ marginBottom: '1rem' }}>or click to browse files</p>
              <div style={{
                display: 'flex',
                gap: '0.5rem',
                justifyContent: 'center',
                flexWrap: 'wrap',
                fontSize: '0.8rem'
              }}>
                {['JPG', 'PNG', 'WebP', 'GIF', 'MP4', 'MOV', 'AVI'].map(ext => (
                  <span key={ext} style={{
                    background: 'var(--bg-card)',
                    border: '1px solid var(--border)',
                    borderRadius: '4px',
                    padding: '0.2rem 0.5rem',
                    fontFamily: 'var(--font-mono)',
                    color: 'var(--text-muted)'
                  }}>{ext}</span>
                ))}
              </div>
              <p style={{ fontSize: '0.8rem', marginTop: '1rem', color: 'var(--text-muted)' }}>
                Maximum file size: 50MB
              </p>
            </div>
          )}
        </div>

        {/* Error alert */}
        {error && <div className="alert alert-error" style={{ marginTop: '1rem' }}>{error}</div>}

        {/* Scan progress */}
        {uploading && (
          <div className="card" style={{ marginTop: '1.5rem' }}>
            <div style={{ marginBottom: '1rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.85rem', color: 'var(--cyan)' }}>
                {scanStage}
              </div>
              <div style={{ fontFamily: 'var(--font-display)', fontSize: '0.9rem', color: 'var(--cyan)' }}>
                {progress}%
              </div>
            </div>
            <div className="progress-bar">
              <div
                className="progress-fill safe"
                style={{ width: `${progress}%`, transition: 'width 0.5s ease' }}
              />
            </div>
            <p style={{ marginTop: '0.75rem', fontSize: '0.8rem', textAlign: 'center' }}>
              Please wait while we analyze your media...
            </p>
          </div>
        )}

        {/* Action buttons */}
        {!uploading && (
          <div style={{ display: 'flex', gap: '1rem', marginTop: '1.5rem' }}>
            <button
              className="btn btn-primary btn-lg"
              onClick={handleUpload}
              disabled={!file || uploading}
              style={{ flex: 1 }}
            >
              🔍 Scan File for Deepfakes
            </button>
            <button
              className="btn btn-ghost"
              onClick={() => fileInputRef.current.click()}
            >
              Choose Different File
            </button>
          </div>
        )}

        {/* Info card */}
        <div className="card" style={{ marginTop: '2rem', borderColor: 'rgba(0,212,255,0.2)' }}>
          <h3 style={{ marginBottom: '0.75rem', fontSize: '0.95rem', color: 'var(--cyan)' }}>
            🧠 How Detection Works
          </h3>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>
            {[
              ['📋 Metadata Check', 'File type, size, and format consistency'],
              ['🔬 Pixel Analysis', 'Noise, compression artifacts, edge patterns'],
              ['🎬 Frame Analysis', 'Temporal consistency for video files'],
              ['🤖 AI Scoring', 'Combined authenticity probability score'],
            ].map(([title, desc]) => (
              <div key={title}>
                <div style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-primary)', marginBottom: '0.2rem' }}>{title}</div>
                <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{desc}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default UploadPage;
