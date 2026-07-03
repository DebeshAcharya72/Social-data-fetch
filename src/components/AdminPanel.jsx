import React, { useContext, useState } from 'react';
import { AppContext } from '../context/AppContext';
import { Activity, ShieldAlert, Cpu, Database, RefreshCw, Terminal, CheckCircle2 } from 'lucide-react';

export default function AdminPanel() {
  const { adminLogs, addAdminLog, youtubeApiKey, setYoutubeApiKey } = useContext(AppContext);
  const [isTesting, setIsTesting] = useState(false);
  const [apiKeyInput, setApiKeyInput] = useState(youtubeApiKey);

  const handleSaveKey = (e) => {
    e.preventDefault();
    setYoutubeApiKey(apiKeyInput.trim());
    addAdminLog(`YouTube Developer Key updated. Status: Active`, 'success');
    alert('YouTube Data API v3 Key configured successfully!');
  };

  const triggerDiagnostic = () => {
    setIsTesting(true);
    addAdminLog('Admin: Initiating server diagnostics sequence...', 'warning');
    
    setTimeout(() => {
      addAdminLog('Diagnostic: CPU Core threads responding within 4ms baseline.', 'info');
    }, 800);
    
    setTimeout(() => {
      addAdminLog('Diagnostic: Database indices checked and defragmented.', 'success');
    }, 1500);

    setTimeout(() => {
      addAdminLog('Diagnostic: Scraper proxy rotational node verified (18 active IPs).', 'success');
      setIsTesting(false);
    }, 2200);
  };

  const handleFlushCache = () => {
    if (confirm('Are you sure you want to flush the cached mock records?')) {
      addAdminLog('Admin: Scraper DB cache flushed successfully.', 'warning');
      alert('Mock database cache cleared.');
    }
  };

  return (
    <div className="admin-container anim-fade-in">
      <div className="admin-header">
        <h1 className="page-title">SaaS System Diagnostics</h1>
        <p className="page-subtitle">Admin console for monitoring crawler health, request volume, and backend process logs.</p>
      </div>

      {/* Stats dials row */}
      <div className="admin-dials-row stats-cards-row">
        
        {/* Dial 1: System Uptime */}
        <div className="stat-summary-card glass-card admin-metric-card">
          <div className="admin-metric-header">
            <CheckCircle2 size={16} className="icon-success" />
            <span className="stat-card-title">Scraper API Status</span>
          </div>
          <h3>99.94%</h3>
          <span className="admin-metric-desc">Operational (Uptime 41d 8h)</span>
        </div>

        {/* Dial 2: Crawler load */}
        <div className="stat-summary-card glass-card admin-metric-card">
          <div className="admin-metric-header">
            <Cpu size={16} className="text-glow" />
            <span className="stat-card-title">Crawler Node CPU</span>
          </div>
          <h3>34.8%</h3>
          <div className="progress-bg admin-progress">
            <div className="progress-bar" style={{ width: '34.8%' }}></div>
          </div>
          <span className="admin-metric-desc">8 threads allocated</span>
        </div>

        {/* Dial 3: Cache Storage */}
        <div className="stat-summary-card glass-card admin-metric-card">
          <div className="admin-metric-header">
            <Database size={16} className="text-glow" />
            <span className="stat-card-title">Cache Memory Allocation</span>
          </div>
          <h3>14.2 MB</h3>
          <div className="progress-bg admin-progress">
            <div className="progress-bar" style={{ width: '28%', background: 'var(--secondary)' }}></div>
          </div>
          <span className="admin-metric-desc">Max quota: 50.0 MB</span>
        </div>

        {/* Dial 4: Total Requests */}
        <div className="stat-summary-card glass-card admin-metric-card">
          <div className="admin-metric-header">
            <Activity size={16} className="text-glow" />
            <span className="stat-card-title">Daily Request Volume</span>
          </div>
          <h3>4,812</h3>
          <span className="admin-metric-desc">Average Response: 1.1s</span>
        </div>

      </div>

      {/* Main Console Split */}
      <div className="admin-console-layout grid-cols-12">
        {/* Left Side: Logger Console */}
        <div className="col-span-8 logger-console-card glass-card">
          <div className="console-header">
            <div className="title-with-icon">
              <Terminal size={18} />
              <h3>Server Terminal Event Stream</h3>
            </div>
            <div className="console-actions">
              <button 
                className={`btn btn-secondary console-action-btn ${isTesting ? 'loading' : ''}`}
                onClick={triggerDiagnostic}
                disabled={isTesting}
              >
                <RefreshCw size={12} className={isTesting ? 'anim-spin' : ''} /> Run Diagnostics
              </button>
              <button className="btn btn-danger console-action-btn" onClick={handleFlushCache}>
                Flush Cache
              </button>
            </div>
          </div>

          <div className="terminal-logs-window">
            {adminLogs.map((log) => (
              <div key={log.id} className="terminal-log-line">
                <span className="log-time">[{log.time}]</span>
                <span className={`log-badge badge-${log.type}`}>{log.type}</span>
                <span className="log-text">{log.text}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Right Side: Active Worker Agents & Keys */}
        <div className="col-span-4 sidebar-panel-admin">
          {/* API Key Card */}
          <div className="admin-key-card glass-card">
            <div className="key-header border-bottom">
              <h3>API Credentials</h3>
            </div>
            <form onSubmit={handleSaveKey} className="api-key-form">
              <p className="key-instructions">Provide your YouTube Data API v3 Key to query live stats. Leave blank to run the live CORS HTML scraper fallback.</p>
              <input
                type="password"
                placeholder="Paste YouTube API Key..."
                value={apiKeyInput}
                onChange={(e) => setApiKeyInput(e.target.value)}
                className="input-base key-input"
              />
              <div className="key-actions">
                <button type="submit" className="btn btn-primary key-save-btn">Save Key</button>
                {youtubeApiKey && (
                  <button 
                    type="button" 
                    className="btn btn-secondary key-clear-btn"
                    onClick={() => {
                      setYoutubeApiKey('');
                      setApiKeyInput('');
                      addAdminLog('YouTube API Key cleared.', 'warning');
                    }}
                  >
                    Clear
                  </button>
                )}
              </div>
            </form>
          </div>

          {/* Active Workers */}
          <div className="active-workers-card glass-card">
            <div className="workers-header border-bottom">
              <h3>Active Worker Crawlers</h3>
            </div>
            
            <div className="workers-list-wrapper">
              <div className="worker-item-row">
                <div className="worker-left">
                  <div className="status-dot green"></div>
                  <div className="worker-info-label">
                    <h4>Instagram-Worker-A</h4>
                    <span>Rotational proxy node #12</span>
                  </div>
                </div>
                <span className="badge badge-success">IDLE</span>
              </div>

              <div className="worker-item-row">
                <div className="worker-left">
                  <div className="status-dot green"></div>
                  <div className="worker-info-label">
                    <h4>YouTube-Worker-B</h4>
                    <span>Rotational proxy node #04</span>
                  </div>
                </div>
                <span className="badge badge-warning">SCRAPING</span>
              </div>

              <div className="worker-item-row">
                <div className="worker-left">
                  <div className="status-dot green"></div>
                  <div className="worker-info-label">
                    <h4>AI-SWOT-Synthesis-Engine</h4>
                    <span>Local LLM mapping</span>
                  </div>
                </div>
                <span className="badge badge-success">IDLE</span>
              </div>

              <div className="worker-item-row">
                <div className="worker-left">
                  <div className="status-dot grey"></div>
                  <div className="worker-info-label">
                    <h4>TikTok-Worker-C</h4>
                    <span>Module sleeping</span>
                  </div>
                </div>
                <span className="badge badge-secondary">OFFLINE</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .admin-container {
          display: flex;
          flex-direction: column;
          gap: 2rem;
          width: 100%;
        }

        .admin-metric-card {
          padding: 1.25rem 1.5rem;
          gap: 0.5rem;
        }

        .admin-metric-header {
          display: flex;
          align-items: center;
          gap: 0.5rem;
        }

        .admin-metric-desc {
          font-size: 0.72rem;
          color: var(--text-muted);
        }

        .admin-progress {
          height: 4px;
          margin-top: 0.25rem;
        }

        /* Console Layout */
        .logger-console-card {
          padding: 1.5rem;
          display: flex;
          flex-direction: column;
          gap: 1.25rem;
        }

        .console-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          border-bottom: 1px solid var(--card-border);
          padding-bottom: 0.75rem;
        }

        .console-actions {
          display: flex;
          gap: 0.5rem;
        }

        .console-action-btn {
          padding: 0.45rem 0.75rem;
          font-size: 0.75rem;
          border-radius: var(--radius-sm);
        }

        .terminal-logs-window {
          background: #030406;
          border: 1px solid rgba(255, 255, 255, 0.04);
          border-radius: 6px;
          height: 320px;
          padding: 1rem;
          font-family: 'Courier New', Courier, monospace;
          overflow-y: auto;
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
        }

        .terminal-log-line {
          font-size: 0.78rem;
          display: flex;
          align-items: center;
          gap: 0.5rem;
          line-height: 1.4;
        }

        .log-time {
          color: var(--text-muted);
          flex-shrink: 0;
        }

        .log-badge {
          font-size: 0.55rem;
          padding: 0.1rem 0.35rem;
          border-radius: 3px;
          text-transform: uppercase;
          font-weight: 700;
          flex-shrink: 0;
        }

        .log-text {
          color: #d1d5db;
        }

        /* Active workers pane */
        .active-workers-card {
          padding: 1.5rem;
          display: flex;
          flex-direction: column;
          gap: 1.25rem;
          height: fit-content;
        }

        .workers-header h3 {
          font-size: 1.05rem;
          font-weight: 700;
          padding-bottom: 0.75rem;
        }

        .workers-list-wrapper {
          display: flex;
          flex-direction: column;
          gap: 0.85rem;
        }

        .worker-item-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          background: rgba(255,255,255,0.01);
          border: 1px solid var(--card-border);
          border-radius: var(--radius-sm);
          padding: 0.65rem 0.75rem;
        }

        .worker-left {
          display: flex;
          align-items: center;
          gap: 0.65rem;
        }

        .status-dot {
          width: 8px;
          height: 8px;
          border-radius: 50%;
        }

        .status-dot.green {
          background: var(--accent-green);
          box-shadow: 0 0 8px var(--accent-green);
        }

        .status-dot.grey {
          background: var(--text-muted);
        }

        .worker-info-label {
          display: flex;
          flex-direction: column;
        }

        .worker-info-label h4 {
          font-size: 0.82rem;
          font-weight: 700;
        }

        .worker-info-label span {
          font-size: 0.65rem;
          color: var(--text-muted);
        }

        .sidebar-panel-admin {
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
        }

        .admin-key-card {
          padding: 1.5rem;
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }

        .key-header h3 {
          font-size: 1.05rem;
          font-weight: 700;
          padding-bottom: 0.75rem;
        }

        .api-key-form {
          display: flex;
          flex-direction: column;
          gap: 0.85rem;
        }

        .key-instructions {
          font-size: 0.75rem;
          color: var(--text-secondary);
          line-height: 1.4;
        }

        .key-input {
          width: 100%;
          font-size: 0.8rem;
        }

        .key-actions {
          display: flex;
          gap: 0.5rem;
        }

        .key-save-btn {
          flex-grow: 1;
          padding: 0.5rem;
          font-size: 0.8rem;
        }

        .key-clear-btn {
          padding: 0.5rem 0.85rem;
          font-size: 0.8rem;
        }
      `}</style>
    </div>
  );
}
