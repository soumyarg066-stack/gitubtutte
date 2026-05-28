// ============================================================
// File: frontend/src/pages/HomePage.js
// Landing page with hero, features, and CTA
// ============================================================

import React from 'react';
import { Link } from 'react-router-dom';

const features = [
  { icon: '🧠', title: 'AI Detection Engine', desc: 'Advanced algorithms analyze pixel patterns, metadata, and frame consistency to detect manipulation.' },
  { icon: '⚡', title: 'Real-Time Scanning', desc: 'Upload and receive authenticity scores in seconds with our fast analysis pipeline.' },
  { icon: '📊', title: 'Detailed Reports', desc: 'Get comprehensive breakdown including confidence levels, risk assessment, and analysis metadata.' },
  { icon: '🚨', title: 'Fake Content Reporting', desc: 'Report suspicious media you find online. Our team investigates all submissions.' },
  { icon: '🔐', title: 'Secure & Private', desc: 'JWT-authenticated sessions and secure file handling ensure your data stays protected.' },
  { icon: '📜', title: 'Scan History', desc: 'Access all your previous scans and results in one organized dashboard.' },
];

const steps = [
  { num: '01', title: 'Create Account', desc: 'Register for free to get full access to all detection features.' },
  { num: '02', title: 'Upload Media', desc: 'Upload any image or video file up to 50MB for analysis.' },
  { num: '03', title: 'AI Analysis', desc: 'Our engine analyzes metadata, pixels, and frame patterns.' },
  { num: '04', title: 'View Results', desc: 'Get your authenticity score with detailed breakdown report.' },
];

const HomePage = () => {
  const isLoggedIn = !!localStorage.getItem('userToken');

  return (
    <div>
      {/* ── HERO ── */}
      <section style={{
        background: 'radial-gradient(ellipse at 50% -20%, rgba(0,212,255,0.12) 0%, transparent 60%)',
        padding: '6rem 1.5rem 5rem',
        textAlign: 'center',
        borderBottom: '1px solid var(--border)'
      }}>
        <div style={{ maxWidth: '720px', margin: '0 auto' }}>
          <div style={{
            display: 'inline-block',
            background: 'rgba(0,212,255,0.1)',
            border: '1px solid rgba(0,212,255,0.3)',
            borderRadius: '999px',
            padding: '0.3rem 1rem',
            fontSize: '0.8rem',
            color: 'var(--cyan)',
            marginBottom: '1.5rem',
            fontFamily: 'var(--font-mono)'
          }}>
            ⚡ AI-Powered Media Verification System
          </div>

          <h1 style={{ marginBottom: '1.25rem', lineHeight: 1.2, fontSize: '3rem' }}>
            Detect <span style={{ color: 'var(--red)' }}>Deepfakes</span> &<br />
            Verify <span style={{ color: 'var(--cyan)' }}>Media Authenticity</span>
          </h1>

          <p style={{ fontSize: '1.1rem', maxWidth: '560px', margin: '0 auto 2.5rem', color: 'var(--text-secondary)' }}>
            Upload any image or video to instantly detect AI-generated deepfakes, 
            manipulated media, and synthetic content with our advanced verification system.
          </p>

          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link to={isLoggedIn ? '/upload' : '/register'} className="btn btn-primary btn-lg">
              🔍 Start Scanning Free
            </Link>
            <Link to="/login" className="btn btn-outline btn-lg">
              Sign In
            </Link>
          </div>

          {/* Stats row */}
          <div style={{
            display: 'flex',
            gap: '3rem',
            justifyContent: 'center',
            marginTop: '3.5rem',
            flexWrap: 'wrap'
          }}>
            {[['10K+', 'Scans Performed'], ['94%', 'Detection Accuracy'], ['< 3s', 'Analysis Time']].map(([val, label]) => (
              <div key={label} style={{ textAlign: 'center' }}>
                <div style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: '1.75rem',
                  color: 'var(--cyan)',
                  fontWeight: 800
                }}>{val}</div>
                <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── HOW IT WORKS ── */}
      <section style={{ padding: '5rem 1.5rem', borderBottom: '1px solid var(--border)' }}>
        <div style={{ maxWidth: '900px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
            <h2>How It Works</h2>
            <p>Four simple steps to verify any media file</p>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '1.5rem' }}>
            {steps.map((step) => (
              <div key={step.num} className="card" style={{ textAlign: 'center' }}>
                <div style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: '2.5rem',
                  color: 'rgba(0,212,255,0.2)',
                  fontWeight: 800,
                  lineHeight: 1
                }}>{step.num}</div>
                <h3 style={{ marginTop: '0.75rem', marginBottom: '0.5rem' }}>{step.title}</h3>
                <p style={{ fontSize: '0.875rem' }}>{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FEATURES ── */}
      <section style={{ padding: '5rem 1.5rem', borderBottom: '1px solid var(--border)' }}>
        <div style={{ maxWidth: '1000px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
            <h2>Key Features</h2>
            <p>Everything you need to fight misinformation</p>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.25rem' }}>
            {features.map((f) => (
              <div key={f.title} className="card" style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
                <span style={{ fontSize: '1.75rem', flexShrink: 0 }}>{f.icon}</span>
                <div>
                  <h3 style={{ marginBottom: '0.4rem', fontSize: '1rem' }}>{f.title}</h3>
                  <p style={{ fontSize: '0.85rem' }}>{f.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section style={{ padding: '5rem 1.5rem', textAlign: 'center' }}>
        <div style={{ maxWidth: '540px', margin: '0 auto' }}>
          <h2 style={{ marginBottom: '1rem' }}>Ready to Detect Deepfakes?</h2>
          <p style={{ marginBottom: '2rem' }}>
            Join thousands of users protecting themselves from misinformation.
          </p>
          <Link to={isLoggedIn ? '/upload' : '/register'} className="btn btn-primary btn-lg">
            🚀 Get Started Free
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer style={{
        borderTop: '1px solid var(--border)',
        padding: '1.5rem',
        textAlign: 'center',
        color: 'var(--text-muted)',
        fontSize: '0.8rem'
      }}>
        <p>© 2024 DeepfakeDetect — College Project | Built with React.js, Node.js, MySQL</p>
        <Link to="/admin/login" style={{ color: 'var(--text-muted)', marginTop: '0.25rem', display: 'block' }}>
          Admin Portal
        </Link>
      </footer>
    </div>
  );
};

export default HomePage;
