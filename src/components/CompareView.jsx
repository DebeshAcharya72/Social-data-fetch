import React, { useContext } from 'react';
import { AppContext } from '../context/AppContext';
import { ArrowLeftRight, Trash2, ArrowRight, Award, Compass } from 'lucide-react';

export default function CompareView() {
  const { compareList, toggleCompare, performSearch, setActiveRoute } = useContext(AppContext);

  const formatFollowers = (count) => {
    if (count >= 1000000) return `${(count / 1000000).toFixed(1)}M`;
    if (count >= 1000) return `${(count / 1000).toFixed(0)}K`;
    return count;
  };

  // Find max values to highlight winners
  const getMaxMetric = (metricKey) => {
    if (compareList.length === 0) return 0;
    return Math.max(...compareList.map(c => c[metricKey] || 0));
  };

  const maxFollowers = getMaxMetric('followers');
  const maxEngagement = getMaxMetric('engagementRate');
  const maxCreatorScore = getMaxMetric('creatorScore');
  const maxSafetyScore = getMaxMetric('safetyScore');

  return (
    <div className="compare-container anim-fade-in">
      <div className="compare-header">
        <h1 className="page-title">Creator Comparison Matrix</h1>
        <p className="page-subtitle">Cross-reference metrics, audience indexes, and safety scores side-by-side.</p>
      </div>

      {compareList.length === 0 ? (
        <div className="empty-compare glass-card">
          <ArrowLeftRight size={44} className="icon-muted" />
          <h3>Comparison List Empty</h3>
          <p>Go to the Discovery catalog or Saved folders and toggle "Compare" on your target creators.</p>
          <button className="btn btn-primary" onClick={() => setActiveRoute('discovery')}>
            Browse Discovery Catalog
          </button>
        </div>
      ) : (
        <div className="compare-grid-wrapper glass-card">
          {/* Grid Layout depending on compare list length */}
          <div className="compare-matrix-table">
            
            {/* Headers Row */}
            <div className="matrix-row headers-row">
              <div className="matrix-label-cell">Profile Details</div>
              {compareList.map(creator => (
                <div key={creator.handle} className="matrix-data-cell profile-data-header">
                  <button className="remove-matrix-btn" onClick={() => toggleCompare(creator)}>
                    <Trash2 size={14} />
                  </button>
                  <img src={creator.avatar} alt={creator.displayName} className="compare-avatar" />
                  <h4>{creator.displayName}</h4>
                  <span className="compare-handle">@{creator.handle}</span>
                  <span className={`badge badge-primary platform-mini-badge ${creator.platform}`}>
                    {creator.platform}
                  </span>
                </div>
              ))}
            </div>

            {/* Followers Row */}
            <div className="matrix-row">
              <div className="matrix-label-cell">Audience Size</div>
              {compareList.map(creator => {
                const isWinner = creator.followers === maxFollowers && compareList.length > 1;
                return (
                  <div key={creator.handle} className={`matrix-data-cell ${isWinner ? 'winner-cell' : ''}`}>
                    <span className="val-text">{formatFollowers(creator.followers)}</span>
                    {isWinner && <span className="winner-tag"><Award size={10} /> Max</span>}
                  </div>
                );
              })}
            </div>

            {/* Engagement Rate Row */}
            <div className="matrix-row">
              <div className="matrix-label-cell">Engagement Rate</div>
              {compareList.map(creator => {
                const isWinner = creator.engagementRate === maxEngagement && compareList.length > 1;
                return (
                  <div key={creator.handle} className={`matrix-data-cell ${isWinner ? 'winner-cell' : ''}`}>
                    <span className="val-text text-glow">{creator.engagementRate}%</span>
                    {isWinner && <span className="winner-tag"><Award size={10} /> Best</span>}
                  </div>
                );
              })}
            </div>

            {/* Creator Score Row */}
            <div className="matrix-row">
              <div className="matrix-label-cell">Creator Score</div>
              {compareList.map(creator => {
                const isWinner = creator.creatorScore === maxCreatorScore && compareList.length > 1;
                return (
                  <div key={creator.handle} className={`matrix-data-cell highlight-primary ${isWinner ? 'winner-cell' : ''}`}>
                    <span className="val-text">{creator.creatorScore} / 100</span>
                    {isWinner && <span className="winner-tag"><Award size={10} /> Winner</span>}
                  </div>
                );
              })}
            </div>

            {/* Brand Safety Row */}
            <div className="matrix-row">
              <div className="matrix-label-cell">Brand Safety Rating</div>
              {compareList.map(creator => {
                const isWinner = creator.safetyScore === maxSafetyScore && compareList.length > 1;
                return (
                  <div key={creator.handle} className={`matrix-data-cell ${isWinner ? 'winner-cell' : ''}`}>
                    <span className="val-text">{creator.safetyScore}%</span>
                    {isWinner && <span className="winner-tag"><Award size={10} /> Safest</span>}
                  </div>
                );
              })}
            </div>

            {/* Niches Row */}
            <div className="matrix-row">
              <div className="matrix-label-cell">Primary Niche</div>
              {compareList.map(creator => (
                <div key={creator.handle} className="matrix-data-cell">
                  <span className="badge badge-primary">{creator.primaryNiche}</span>
                </div>
              ))}
            </div>

            {/* Tone Row */}
            <div className="matrix-row">
              <div className="matrix-label-cell">Creative Tone</div>
              {compareList.map(creator => (
                <div key={creator.handle} className="matrix-data-cell">
                  <span className="val-text">{creator.tone}</span>
                </div>
              ))}
            </div>

            {/* Action Row */}
            <div className="matrix-row footer-actions-row">
              <div className="matrix-label-cell">Quick Actions</div>
              {compareList.map(creator => (
                <div key={creator.handle} className="matrix-data-cell">
                  <button 
                    className="btn btn-primary compare-analyze-btn"
                    onClick={() => performSearch(creator.handle)}
                  >
                    View Analysis <ArrowRight size={12} />
                  </button>
                </div>
              ))}
            </div>

          </div>
        </div>
      )}

      <style>{`
        .compare-container {
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
          width: 100%;
        }

        .empty-compare {
          padding: 6rem 2rem;
          text-align: center;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 1.25rem;
          max-width: 600px;
          margin: 3rem auto;
        }

        .icon-muted {
          color: var(--text-muted);
        }

        .compare-grid-wrapper {
          padding: 1.5rem;
          overflow-x: auto;
        }

        /* Matrix Table Layout */
        .compare-matrix-table {
          display: flex;
          flex-direction: column;
          min-width: 600px;
        }

        .matrix-row {
          display: flex;
          align-items: center;
          border-bottom: 1px solid var(--card-border);
          padding: 0.85rem 0;
        }

        .matrix-row:last-child {
          border-bottom: none;
        }

        .matrix-label-cell {
          width: 200px;
          flex-shrink: 0;
          font-weight: 700;
          font-size: 0.85rem;
          color: var(--text-secondary);
          text-transform: uppercase;
          letter-spacing: 0.03em;
        }

        .matrix-data-cell {
          flex-grow: 1;
          flex-basis: 0;
          padding: 0 1rem;
          font-size: 0.9rem;
          display: flex;
          align-items: center;
          gap: 0.5rem;
          position: relative;
        }

        /* Headers block */
        .profile-data-header {
          flex-direction: column;
          align-items: center;
          text-align: center;
          gap: 0.35rem;
          padding-bottom: 1rem;
        }

        .compare-avatar {
          width: 50px;
          height: 50px;
          border-radius: 8px;
          object-fit: cover;
          border: 1px solid var(--primary);
        }

        .profile-data-header h4 {
          font-size: 0.95rem;
          font-weight: 700;
        }

        .compare-handle {
          font-size: 0.75rem;
          color: var(--text-muted);
        }

        .platform-mini-badge {
          font-size: 0.6rem;
          padding: 0.15rem 0.4rem;
        }
        
        .platform-mini-badge.instagram { background: rgba(225, 48, 108, 0.12); color: #fb7185; }
        .platform-mini-badge.youtube { background: rgba(255, 0, 0, 0.12); color: #ef4444; }

        .remove-matrix-btn {
          position: absolute;
          top: 0;
          right: 15px;
          background: transparent;
          border: none;
          color: var(--text-muted);
          cursor: pointer;
          transition: color 0.2s ease;
        }

        .remove-matrix-btn:hover {
          color: var(--accent);
        }

        /* Winner Highlighting */
        .winner-cell {
          background: rgba(16, 185, 129, 0.05);
          border-radius: 6px;
          border: 1px solid rgba(16, 185, 129, 0.15);
          padding: 0.5rem 1rem;
        }

        .winner-cell .val-text {
          color: #34d399;
          font-weight: 700;
          text-shadow: 0 0 8px rgba(16, 185, 129, 0.2);
        }

        .winner-tag {
          font-size: 0.65rem;
          font-weight: 700;
          color: #34d399;
          background: rgba(16, 185, 129, 0.12);
          padding: 0.15rem 0.35rem;
          border-radius: 4px;
          text-transform: uppercase;
          display: inline-flex;
          align-items: center;
          gap: 0.15rem;
        }

        .highlight-primary .val-text {
          color: white;
          font-weight: 700;
        }

        .compare-analyze-btn {
          padding: 0.45rem 0.75rem;
          font-size: 0.75rem;
        }

        .footer-actions-row {
          padding-top: 1.5rem;
        }
      `}</style>
    </div>
  );
}
