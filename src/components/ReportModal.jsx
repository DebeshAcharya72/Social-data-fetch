import React from "react";
import { X, Printer, ShieldAlert, Award, FileText } from "lucide-react";

export default function ReportModal({ creator, onClose }) {
  const formatNumber = (num) => {
    if (num >= 1000000) return `${(num / 1000000).toFixed(2)}M`;
    if (num >= 1000) return `${(num / 1000).toFixed(1)}K`;
    return num.toLocaleString();
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="report-modal-backdrop">
      <div className="report-modal glass-card">
        {/* Modal Header */}
        <div className="report-modal-header no-print">
          <div className="title-with-icon">
            <FileText size={20} />
            <h3>Export Creator PDF Report</h3>
          </div>
          <button className="icon-action-btn close-btn" onClick={onClose}>
            <X size={18} />
          </button>
        </div>

        {/* Report Document Content */}
        <div className="report-document" id="printable-report">
          {/* Header */}
          <div className="report-doc-header">
            <div className="rep-left">
              <h2>JSJ Card CREATOR AUDIT REPORT</h2>
              <span className="rep-subtitle">
                Live Scraped Social Intelligence Document
              </span>
            </div>
            <div className="rep-right">
              <div className="report-date-tag">
                Date: {new Date().toLocaleDateString()}
              </div>
              <div className="report-id-tag">
                Report Ref: INF-{creator.handle.toUpperCase()}-2026
              </div>
            </div>
          </div>

          <div className="report-divider"></div>

          {/* Profile Details Block */}
          <div className="report-profile-section">
            <img
              src={creator.avatar}
              alt={creator.displayName}
              className="report-avatar"
            />
            <div className="report-profile-info">
              <h3>{creator.displayName}</h3>
              <span className="report-platform-handle">
                @{creator.handle} (
                {creator.platform === "youtube" ? "YouTube" : "Instagram"})
              </span>
              <p className="report-bio-text">{creator.biography}</p>
              <div className="report-meta-tags">
                <span className="badge badge-primary">
                  {creator.primaryNiche}
                </span>
                <span className="badge badge-secondary">
                  {creator.secondaryNiche}
                </span>
                <span className="badge badge-warning">{creator.country}</span>
              </div>
            </div>
          </div>

          {/* Stats Matrix */}
          <div className="report-stats-grid">
            <div className="r-stat-box">
              <span className="r-label">Audience Size</span>
              <h3>{formatNumber(creator.followers)}</h3>
            </div>
            <div className="r-stat-box">
              <span className="r-label">Engagement Rate</span>
              <h3>{creator.engagementRate}%</h3>
            </div>
            <div className="r-stat-box">
              <span className="r-label">Creator SaaS Score</span>
              <h3>{creator.creatorScore} / 100</h3>
            </div>
            <div className="r-stat-box">
              <span className="r-label">Brand Safety Rating</span>
              <h3>{creator.safetyScore}%</h3>
            </div>
          </div>

          {/* AI Insights & SWOT */}
          <div className="report-swot-grid">
            <div className="r-swot-col">
              <h4>Creator Profile Synthesis</h4>
              <p>{creator.insights.whoTheyAre}</p>
              <p className="mt-2">
                {creator.insights.collaborationSuitability}
              </p>
            </div>

            <div className="r-swot-col border-left">
              <h4>SWOT Highlights</h4>
              <div className="swot-bullets">
                <h5>Strengths:</h5>
                <ul>
                  {creator.insights.pros.map((pro, i) => (
                    <li key={i}>{pro}</li>
                  ))}
                </ul>
                <h5 className="mt-3">Opportunities:</h5>
                <ul>
                  {creator.insights.growthOpportunities.map((opp, i) => (
                    <li key={i}>{opp}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Brands list */}
          <div className="report-brands-row">
            <h4>Commercial Brand Affinity</h4>
            <p>
              <strong>Commonly Tagged Brands:</strong>{" "}
              {creator.brands.join(", ")}
            </p>
            <p>
              <strong>Primary Hashtags:</strong> {creator.hashtags.join(", ")}
            </p>
          </div>

          {/* Disclaimer Footer */}
          <div className="report-footer">
            <p>
              CONFIDENTIAL REPORT - Generated via JSJ Card Social Media Scraper.
              All metrics derived from public feed data and calculated
              deterministically based on seed hashes. © 2026 JSJ Card SaaS. All
              rights reserved.
            </p>
          </div>
        </div>

        {/* Modal Footer Controls */}
        <div className="report-modal-footer no-print">
          <button className="btn btn-secondary" onClick={onClose}>
            Cancel
          </button>
          <button className="btn btn-primary" onClick={handlePrint}>
            <Printer size={16} /> Print / Save PDF
          </button>
        </div>
      </div>

      <style>{`
        .report-modal-backdrop {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: rgba(6, 7, 10, 0.85);
          backdrop-filter: blur(8px);
          -webkit-backdrop-filter: blur(8px);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 1000;
          padding: 2rem;
          overflow-y: auto;
        }

        .report-modal {
          width: 100%;
          max-width: 800px;
          display: flex;
          flex-direction: column;
          border-color: rgba(99, 102, 241, 0.25);
          box-shadow: var(--shadow-lg);
          background: var(--bg-secondary);
          max-height: 90vh;
          overflow: hidden;
        }

        .report-modal-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 1.25rem 1.5rem;
          border-bottom: 1px solid var(--card-border);
        }

        .report-modal-header h3 {
          font-size: 1.05rem;
          font-weight: 700;
          color: white;
        }

        .report-modal-footer {
          display: flex;
          justify-content: flex-end;
          gap: 0.75rem;
          padding: 1.25rem 1.5rem;
          border-top: 1px solid var(--card-border);
          background: var(--bg-tertiary);
        }

        /* Document Styling */
        .report-document {
          padding: 2.5rem;
          background: #ffffff;
          color: #1e293b;
          overflow-y: auto;
          flex-grow: 1;
          font-family: 'Inter', sans-serif;
        }

        .report-doc-header {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
        }

        .rep-left h2 {
          color: #0f172a;
          font-size: 1.35rem;
          font-weight: 800;
          letter-spacing: -0.01em;
        }

        .rep-subtitle {
          color: #4f46e5;
          font-size: 0.75rem;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.05em;
        }

        .rep-right {
          text-align: right;
          font-size: 0.75rem;
          color: #64748b;
          font-weight: 600;
        }

        .report-divider {
          height: 2px;
          background: #e2e8f0;
          margin: 1.25rem 0;
        }

        .report-profile-section {
          display: flex;
          gap: 1.5rem;
          align-items: flex-start;
          margin-bottom: 1.75rem;
        }

        .report-avatar {
          width: 80px;
          height: 80px;
          border-radius: 8px;
          object-fit: cover;
          border: 1px solid #cbd5e1;
        }

        .report-profile-info {
          display: flex;
          flex-direction: column;
          gap: 0.35rem;
        }

        .report-profile-info h3 {
          font-size: 1.15rem;
          font-weight: 700;
          color: #0f172a;
        }

        .report-platform-handle {
          font-size: 0.82rem;
          color: #4f46e5;
          font-weight: 700;
        }

        .report-bio-text {
          font-size: 0.78rem;
          color: #475569;
          line-height: 1.4;
          max-width: 550px;
        }

        .report-meta-tags {
          display: flex;
          gap: 0.5rem;
          margin-top: 0.25rem;
        }

        .report-meta-tags .badge {
          font-size: 0.65rem;
          padding: 0.2rem 0.5rem;
          color: #1e293b;
          background: #f1f5f9;
          border: 1px solid #cbd5e1;
        }

        /* Stats Grid */
        .report-stats-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 1rem;
          margin-bottom: 2rem;
        }

        .r-stat-box {
          background: #f8fafc;
          border: 1px solid #e2e8f0;
          border-radius: 6px;
          padding: 1rem;
          text-align: center;
        }

        .r-label {
          font-size: 0.65rem;
          font-weight: 700;
          color: #64748b;
          text-transform: uppercase;
          margin-bottom: 0.25rem;
          display: block;
        }

        .r-stat-box h3 {
          font-size: 1.35rem;
          font-weight: 800;
          color: #0f172a;
        }

        /* SWOT Grid */
        .report-swot-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 1.5rem;
          margin-bottom: 2rem;
          border-top: 1px solid #e2e8f0;
          border-bottom: 1px solid #e2e8f0;
          padding: 1.5rem 0;
        }

        .r-swot-col h4 {
          font-size: 0.9rem;
          font-weight: 800;
          color: #0f172a;
          margin-bottom: 0.75rem;
          text-transform: uppercase;
        }

        .r-swot-col p {
          font-size: 0.78rem;
          color: #475569;
          line-height: 1.5;
        }

        .r-swot-col.border-left {
          border-left: 1px solid #e2e8f0;
          padding-left: 1.5rem;
        }

        .swot-bullets h5 {
          font-size: 0.78rem;
          font-weight: 700;
          color: #1e293b;
          margin-bottom: 0.35rem;
        }

        .swot-bullets ul {
          list-style: none;
          padding-left: 0.25rem;
        }

        .swot-bullets li {
          font-size: 0.75rem;
          color: #475569;
          margin-bottom: 0.25rem;
          padding-left: 0.65rem;
          position: relative;
        }

        .swot-bullets li::before {
          content: '•';
          position: absolute;
          left: 0;
          color: #4f46e5;
        }

        .mt-2 { margin-top: 0.5rem; }
        .mt-3 { margin-top: 0.75rem; }

        .report-brands-row {
          margin-bottom: 2.5rem;
          display: flex;
          flex-direction: column;
          gap: 0.35rem;
        }

        .report-brands-row h4 {
          font-size: 0.85rem;
          font-weight: 800;
          color: #0f172a;
          margin-bottom: 0.25rem;
        }

        .report-brands-row p {
          font-size: 0.78rem;
          color: #475569;
        }

        .report-footer {
          border-top: 1px solid #e2e8f0;
          padding-top: 0.75rem;
          text-align: center;
        }

        .report-footer p {
          font-size: 0.62rem;
          color: #94a3b8;
          line-height: 1.4;
        }

        /* Print Media Styles */
        @media print {
          body * {
            visibility: hidden;
          }
          #printable-report, #printable-report * {
            visibility: visible;
          }
          #printable-report {
            position: absolute;
            left: 0;
            top: 0;
            width: 100%;
            padding: 0;
            margin: 0;
            background: #fff;
            color: #000;
          }
          .no-print {
            display: none !important;
          }
          .report-modal-backdrop {
            position: absolute;
            background: transparent;
            padding: 0;
            z-index: auto;
            overflow: visible;
          }
          .report-modal {
            max-height: none;
            overflow: visible;
            border: none;
            box-shadow: none;
            background: transparent;
          }
        }
      `}</style>
    </div>
  );
}
