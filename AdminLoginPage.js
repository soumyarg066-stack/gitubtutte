/* ============================================================
   File: frontend/src/styles/global.css
   Global styles for Deepfake Detection System
   Dark tech-security theme with cyan/red accents
   ============================================================ */

@import url('https://fonts.googleapis.com/css2?family=Orbitron:wght@400;600;800&family=IBM+Plex+Mono:wght@400;500&family=Inter:wght@300;400;500;600&display=swap');

/* ============================================================
   CSS Variables (Design Tokens)
   ============================================================ */
:root {
  --bg-primary: #0a0e1a;
  --bg-secondary: #0f1629;
  --bg-card: #131d35;
  --bg-card-hover: #1a2744;
  --border: #1e3050;
  --border-light: #2a4070;

  --cyan: #00d4ff;
  --cyan-dim: #0099cc;
  --red: #ff3366;
  --red-dim: #cc2255;
  --green: #00ff88;
  --green-dim: #00cc66;
  --yellow: #ffcc00;
  --orange: #ff8800;

  --text-primary: #e8f4ff;
  --text-secondary: #8899bb;
  --text-muted: #4a6080;

  --font-display: 'Orbitron', monospace;
  --font-mono: 'IBM Plex Mono', monospace;
  --font-body: 'Inter', sans-serif;

  --radius: 8px;
  --radius-lg: 14px;
  --shadow: 0 4px 24px rgba(0, 212, 255, 0.08);
  --shadow-red: 0 4px 24px rgba(255, 51, 102, 0.15);
  --transition: 0.2s ease;
}

/* ============================================================
   Base Reset & Body
   ============================================================ */
*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

body {
  font-family: var(--font-body);
  background: var(--bg-primary);
  color: var(--text-primary);
  min-height: 100vh;
  line-height: 1.6;
  -webkit-font-smoothing: antialiased;
}

/* Scrollbar */
::-webkit-scrollbar { width: 6px; }
::-webkit-scrollbar-track { background: var(--bg-secondary); }
::-webkit-scrollbar-thumb { background: var(--border-light); border-radius: 3px; }

/* ============================================================
   Typography
   ============================================================ */
h1, h2, h3 { font-family: var(--font-display); letter-spacing: 0.05em; }
h1 { font-size: 2rem; font-weight: 800; }
h2 { font-size: 1.5rem; font-weight: 600; }
h3 { font-size: 1.1rem; font-weight: 600; }
p { color: var(--text-secondary); }
a { color: var(--cyan); text-decoration: none; }
a:hover { color: var(--text-primary); }

/* ============================================================
   Layout
   ============================================================ */
.container { max-width: 1200px; margin: 0 auto; padding: 0 1.5rem; }
.page { padding: 2rem 1.5rem; max-width: 1200px; margin: 0 auto; }

/* ============================================================
   Navigation
   ============================================================ */
.navbar {
  background: var(--bg-secondary);
  border-bottom: 1px solid var(--border);
  padding: 0 1.5rem;
  height: 64px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  position: sticky;
  top: 0;
  z-index: 100;
}

.navbar-brand {
  font-family: var(--font-display);
  font-size: 1.1rem;
  font-weight: 800;
  color: var(--cyan) !important;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  letter-spacing: 0.1em;
}

.navbar-links { display: flex; align-items: center; gap: 0.25rem; }

.nav-link {
  color: var(--text-secondary) !important;
  padding: 0.4rem 0.8rem;
  border-radius: var(--radius);
  font-size: 0.875rem;
  font-weight: 500;
  transition: var(--transition);
}
.nav-link:hover, .nav-link.active {
  color: var(--text-primary) !important;
  background: var(--bg-card);
}

/* ============================================================
   Cards
   ============================================================ */
.card {
  background: var(--bg-card);
  border: 1px solid var(--border);
  border-radius: var(--radius-lg);
  padding: 1.5rem;
  box-shadow: var(--shadow);
  transition: var(--transition);
}
.card:hover { border-color: var(--border-light); }

.stat-card {
  background: var(--bg-card);
  border: 1px solid var(--border);
  border-radius: var(--radius-lg);
  padding: 1.5rem;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}
.stat-card .stat-value {
  font-family: var(--font-display);
  font-size: 2rem;
  font-weight: 800;
  color: var(--cyan);
}
.stat-card .stat-label { color: var(--text-secondary); font-size: 0.85rem; font-weight: 500; }
.stat-card .stat-icon { font-size: 2rem; }

/* ============================================================
   Buttons
   ============================================================ */
.btn {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  padding: 0.6rem 1.25rem;
  border-radius: var(--radius);
  font-family: var(--font-body);
  font-size: 0.9rem;
  font-weight: 600;
  cursor: pointer;
  border: none;
  transition: var(--transition);
  text-decoration: none;
}
.btn:disabled { opacity: 0.5; cursor: not-allowed; }

.btn-primary {
  background: var(--cyan);
  color: #000;
}
.btn-primary:hover:not(:disabled) { background: #33ddff; color: #000; transform: translateY(-1px); }

.btn-danger {
  background: var(--red);
  color: white;
}
.btn-danger:hover:not(:disabled) { background: #ff5577; transform: translateY(-1px); }

.btn-outline {
  background: transparent;
  color: var(--cyan);
  border: 1px solid var(--cyan);
}
.btn-outline:hover:not(:disabled) { background: rgba(0,212,255,0.1); }

.btn-ghost {
  background: transparent;
  color: var(--text-secondary);
  border: 1px solid var(--border);
}
.btn-ghost:hover { background: var(--bg-card-hover); color: var(--text-primary); }

.btn-lg { padding: 0.875rem 2rem; font-size: 1rem; }
.btn-sm { padding: 0.35rem 0.75rem; font-size: 0.8rem; }

/* ============================================================
   Forms
   ============================================================ */
.form-group { display: flex; flex-direction: column; gap: 0.4rem; margin-bottom: 1.25rem; }

label {
  font-size: 0.85rem;
  font-weight: 600;
  color: var(--text-secondary);
  font-family: var(--font-mono);
  letter-spacing: 0.05em;
  text-transform: uppercase;
}

input, select, textarea {
  background: var(--bg-secondary);
  border: 1px solid var(--border);
  border-radius: var(--radius);
  color: var(--text-primary);
  padding: 0.7rem 1rem;
  font-family: var(--font-body);
  font-size: 0.9rem;
  outline: none;
  transition: var(--transition);
  width: 100%;
}
input:focus, select:focus, textarea:focus {
  border-color: var(--cyan);
  box-shadow: 0 0 0 3px rgba(0, 212, 255, 0.1);
}
input::placeholder { color: var(--text-muted); }

textarea { resize: vertical; min-height: 100px; }

.error-msg { color: var(--red); font-size: 0.8rem; margin-top: 0.25rem; }

/* ============================================================
   Upload Zone
   ============================================================ */
.upload-zone {
  border: 2px dashed var(--border);
  border-radius: var(--radius-lg);
  padding: 3rem 2rem;
  text-align: center;
  cursor: pointer;
  transition: var(--transition);
  background: var(--bg-secondary);
}
.upload-zone:hover, .upload-zone.drag-over {
  border-color: var(--cyan);
  background: rgba(0, 212, 255, 0.05);
}
.upload-icon { font-size: 3rem; margin-bottom: 1rem; }
.upload-zone h3 { color: var(--text-primary); margin-bottom: 0.5rem; }
.upload-zone p { font-size: 0.85rem; }
.upload-zone input[type="file"] { display: none; }

/* ============================================================
   Score Gauge
   ============================================================ */
.score-gauge {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.5rem;
}
.score-circle {
  width: 140px;
  height: 140px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-direction: column;
  font-family: var(--font-display);
  font-size: 2rem;
  font-weight: 800;
  position: relative;
  border: 6px solid var(--border);
}
.score-circle.safe { border-color: var(--green); color: var(--green); box-shadow: 0 0 30px rgba(0,255,136,0.2); }
.score-circle.suspicious { border-color: var(--yellow); color: var(--yellow); box-shadow: 0 0 30px rgba(255,204,0,0.2); }
.score-circle.high_risk { border-color: var(--red); color: var(--red); box-shadow: 0 0 30px rgba(255,51,102,0.3); animation: pulse-red 1.5s infinite; }
.score-label { font-size: 0.75rem; letter-spacing: 0.1em; }

@keyframes pulse-red {
  0%, 100% { box-shadow: 0 0 20px rgba(255,51,102,0.2); }
  50% { box-shadow: 0 0 40px rgba(255,51,102,0.5); }
}

/* ============================================================
   Badges / Chips
   ============================================================ */
.badge {
  display: inline-flex;
  align-items: center;
  padding: 0.2rem 0.6rem;
  border-radius: 20px;
  font-size: 0.75rem;
  font-weight: 600;
  font-family: var(--font-mono);
}
.badge-safe { background: rgba(0,255,136,0.15); color: var(--green); border: 1px solid rgba(0,255,136,0.3); }
.badge-suspicious { background: rgba(255,204,0,0.15); color: var(--yellow); border: 1px solid rgba(255,204,0,0.3); }
.badge-high_risk { background: rgba(255,51,102,0.15); color: var(--red); border: 1px solid rgba(255,51,102,0.3); }
.badge-pending { background: rgba(136,153,187,0.15); color: var(--text-secondary); border: 1px solid var(--border); }
.badge-under_review { background: rgba(255,136,0,0.15); color: var(--orange); border: 1px solid rgba(255,136,0,0.3); }
.badge-resolved { background: rgba(0,212,255,0.15); color: var(--cyan); border: 1px solid rgba(0,212,255,0.3); }

/* ============================================================
   Table
   ============================================================ */
.data-table { width: 100%; border-collapse: collapse; }
.data-table th {
  font-family: var(--font-mono);
  font-size: 0.75rem;
  font-weight: 500;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: var(--text-muted);
  padding: 0.75rem 1rem;
  text-align: left;
  border-bottom: 1px solid var(--border);
}
.data-table td {
  padding: 0.875rem 1rem;
  border-bottom: 1px solid var(--border);
  font-size: 0.875rem;
  color: var(--text-secondary);
}
.data-table tr:hover td { background: var(--bg-card-hover); }
.data-table tr:last-child td { border-bottom: none; }

/* ============================================================
   Loading Spinner
   ============================================================ */
.spinner {
  width: 32px;
  height: 32px;
  border: 3px solid var(--border);
  border-top-color: var(--cyan);
  border-radius: 50%;
  animation: spin 0.7s linear infinite;
}
@keyframes spin { to { transform: rotate(360deg); } }

.loading-overlay {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 1rem;
  padding: 4rem;
  color: var(--text-secondary);
}

/* ============================================================
   Alert / Toast
   ============================================================ */
.alert {
  padding: 0.875rem 1.25rem;
  border-radius: var(--radius);
  font-size: 0.9rem;
  margin-bottom: 1rem;
  display: flex;
  align-items: center;
  gap: 0.5rem;
}
.alert-success { background: rgba(0,255,136,0.1); color: var(--green); border: 1px solid rgba(0,255,136,0.3); }
.alert-error { background: rgba(255,51,102,0.1); color: var(--red); border: 1px solid rgba(255,51,102,0.3); }
.alert-warning { background: rgba(255,204,0,0.1); color: var(--yellow); border: 1px solid rgba(255,204,0,0.3); }
.alert-info { background: rgba(0,212,255,0.1); color: var(--cyan); border: 1px solid rgba(0,212,255,0.3); }

/* ============================================================
   Grid Layouts
   ============================================================ */
.stats-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 1rem; margin-bottom: 2rem; }
.two-col { display: grid; grid-template-columns: 1fr 1fr; gap: 1.5rem; }
.three-col { display: grid; grid-template-columns: repeat(3, 1fr); gap: 1.5rem; }

/* ============================================================
   Page Hero
   ============================================================ */
.page-header {
  margin-bottom: 2rem;
  padding-bottom: 1.5rem;
  border-bottom: 1px solid var(--border);
}
.page-header h1 { margin-bottom: 0.25rem; }
.page-header p { color: var(--text-secondary); }

/* ============================================================
   Scan Result Display
   ============================================================ */
.result-grid {
  display: grid;
  grid-template-columns: 250px 1fr;
  gap: 2rem;
  align-items: start;
}

.analysis-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0.625rem 0;
  border-bottom: 1px solid var(--border);
  font-size: 0.875rem;
}
.analysis-row:last-child { border-bottom: none; }
.analysis-key { color: var(--text-muted); font-family: var(--font-mono); }
.analysis-val { color: var(--text-primary); font-weight: 500; }

/* ============================================================
   Progress Bar
   ============================================================ */
.progress-bar { background: var(--border); border-radius: 999px; height: 8px; overflow: hidden; }
.progress-fill { height: 100%; border-radius: 999px; transition: width 1s ease; }
.progress-fill.safe { background: linear-gradient(90deg, var(--green-dim), var(--green)); }
.progress-fill.suspicious { background: linear-gradient(90deg, var(--yellow), var(--orange)); }
.progress-fill.high_risk { background: linear-gradient(90deg, var(--red-dim), var(--red)); }

/* ============================================================
   Auth Pages
   ============================================================ */
.auth-page {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background: radial-gradient(ellipse at 50% 0%, rgba(0,212,255,0.08) 0%, transparent 70%);
}
.auth-card {
  background: var(--bg-card);
  border: 1px solid var(--border);
  border-radius: var(--radius-lg);
  padding: 2.5rem;
  width: 100%;
  max-width: 440px;
  box-shadow: 0 20px 60px rgba(0,0,0,0.5);
}
.auth-title {
  font-family: var(--font-display);
  font-size: 1.4rem;
  font-weight: 800;
  color: var(--cyan);
  margin-bottom: 0.25rem;
  letter-spacing: 0.1em;
}
.auth-subtitle { color: var(--text-muted); font-size: 0.85rem; margin-bottom: 2rem; }
.auth-divider { text-align: center; color: var(--text-muted); font-size: 0.85rem; margin: 1.25rem 0; }

/* ============================================================
   Sidebar (Admin)
   ============================================================ */
.admin-layout { display: flex; min-height: 100vh; }

.sidebar {
  width: 240px;
  background: var(--bg-secondary);
  border-right: 1px solid var(--border);
  padding: 1.5rem 0;
  display: flex;
  flex-direction: column;
  position: fixed;
  top: 0;
  left: 0;
  height: 100vh;
}

.sidebar-logo {
  padding: 0 1.5rem 1.5rem;
  border-bottom: 1px solid var(--border);
  margin-bottom: 1rem;
}

.sidebar-nav { flex: 1; padding: 0 0.75rem; display: flex; flex-direction: column; gap: 0.25rem; }

.sidebar-link {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding: 0.65rem 1rem;
  border-radius: var(--radius);
  color: var(--text-secondary);
  font-size: 0.875rem;
  font-weight: 500;
  transition: var(--transition);
  text-decoration: none;
}
.sidebar-link:hover, .sidebar-link.active {
  background: var(--bg-card);
  color: var(--cyan);
}
.sidebar-link .icon { font-size: 1rem; }

.admin-content { margin-left: 240px; flex: 1; padding: 2rem; }

/* ============================================================
   Empty State
   ============================================================ */
.empty-state {
  text-align: center;
  padding: 4rem 2rem;
  color: var(--text-muted);
}
.empty-icon { font-size: 3rem; margin-bottom: 1rem; }

/* ============================================================
   Responsive
   ============================================================ */
@media (max-width: 768px) {
  .two-col, .three-col { grid-template-columns: 1fr; }
  .result-grid { grid-template-columns: 1fr; }
  .stats-grid { grid-template-columns: repeat(2, 1fr); }
  .sidebar { display: none; }
  .admin-content { margin-left: 0; }
  h1 { font-size: 1.5rem; }
}
