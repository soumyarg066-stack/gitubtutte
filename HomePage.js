// ============================================================
// File: frontend/src/components/User/ScoreGauge.js
// Circular authenticity score display component
// ============================================================

import React from 'react';

const ScoreGauge = ({ score, riskLevel }) => {
  const getRiskLabel = (risk) => {
    const map = { safe: '✅ AUTHENTIC', suspicious: '⚠️ SUSPICIOUS', high_risk: '🚨 FAKE DETECTED' };
    return map[risk] || risk;
  };

  const getScoreDescription = (score) => {
    if (score >= 80) return 'Media appears authentic with high confidence';
    if (score >= 60) return 'Media shows some signs of manipulation';
    if (score >= 40) return 'Significant manipulation artifacts detected';
    return 'Strong indicators of AI-generated deepfake content';
  };

  return (
    <div className="score-gauge">
      {/* Circular score display */}
      <div className={`score-circle ${riskLevel}`}>
        <span>{score?.toFixed(0)}%</span>
        <span className="score-label" style={{ fontSize: '0.55rem', marginTop: '2px' }}>
          AUTHENTIC
        </span>
      </div>

      {/* Risk label */}
      <div style={{
        fontFamily: 'var(--font-display)',
        fontSize: '0.75rem',
        fontWeight: 600,
        letterSpacing: '0.1em',
        marginTop: '0.5rem'
      }}>
        {getRiskLabel(riskLevel)}
      </div>

      {/* Progress bar */}
      <div style={{ width: '100%', marginTop: '1rem' }}>
        <div className="progress-bar">
          <div
            className={`progress-fill ${riskLevel}`}
            style={{ width: `${score}%` }}
          />
        </div>
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          fontSize: '0.7rem',
          color: 'var(--text-muted)',
          marginTop: '4px'
        }}>
          <span>FAKE</span>
          <span>AUTHENTIC</span>
        </div>
      </div>

      {/* Description */}
      <p style={{
        fontSize: '0.8rem',
        textAlign: 'center',
        color: 'var(--text-secondary)',
        marginTop: '0.75rem'
      }}>
        {getScoreDescription(score)}
      </p>
    </div>
  );
};

export default ScoreGauge;
