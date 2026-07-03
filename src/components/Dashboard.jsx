import React, { useState, useContext } from 'react';
import { AppContext } from '../context/AppContext';
import { 
  MapPin, Globe, CheckCircle2, Heart, MessageSquare, 
  Eye, Calendar, Sparkles, Shield, Bookmark, ArrowLeftRight, FileDown, 
  TrendingUp, Activity, AlertTriangle, ArrowLeft
} from 'lucide-react';
import { Instagram, Youtube } from './BrandIcons';
import ReportModal from './ReportModal';

export default function Dashboard() {
  const { 
    selectedInfluencer, 
    setActiveRoute, 
    collections, 
    saveToCollection, 
    removeFromCollection, 
    createFolder,
    toggleCompare, 
    compareList 
  } = useContext(AppContext);

  const [activeTab, setActiveTab] = useState('overview');
  const [showFolderDropdown, setShowFolderDropdown] = useState(false);
  const [newFolderName, setNewFolderName] = useState('');
  const [showReport, setShowReport] = useState(false);

  if (!selectedInfluencer) {
    return (
      <div className="empty-dashboard-container glass-card anim-fade-in">
        <AlertTriangle size={48} className="icon-warning" />
        <h2>No Profile Selected</h2>
        <p>Please return to the search page and select a creator profile to analyze.</p>
        <button className="btn btn-primary" onClick={() => setActiveRoute('home')}>
          <ArrowLeft size={16} /> Return to Search
        </button>
      </div>
    );
  }

  const creator = selectedInfluencer;
  const isCompared = compareList.some(item => item.handle.toLowerCase() === creator.handle.toLowerCase());

  const formatNumber = (num) => {
    if (num >= 1000000) return `${(num / 1000000).toFixed(2)}M`;
    if (num >= 1000) return `${(num / 1000).toFixed(1)}K`;
    return num.toLocaleString();
  };

  const handleCreateFolderSubmit = (e) => {
    e.preventDefault();
    if (newFolderName.trim()) {
      createFolder(newFolderName.trim());
      setNewFolderName('');
    }
  };

  // Check which collections the creator is in
  const savedCollections = Object.keys(collections).filter(key => 
    collections[key].includes(creator.handle)
  );

  return (
    <div className="dashboard-container anim-fade-in">
      {/* Header Profile Panel */}
      <div className="profile-header-card glass-card">
        <div className="profile-avatar-wrapper">
          <img src={creator.avatar} alt={creator.displayName} className="profile-avatar" />
          <div className={`platform-badge-circle ${creator.platform}`}>
            {creator.platform === 'instagram' ? <Instagram size={18} /> : <Youtube size={18} />}
          </div>
        </div>

        <div className="profile-info-content">
          <div className="profile-name-row">
            <h2>{creator.displayName}</h2>
            {creator.isVerified && <CheckCircle2 size={20} className="icon-verified" />}
            <span className={`badge badge-primary platform-text-badge ${creator.platform}`}>
              {creator.platform}
            </span>
            {creator.dataSource === 'api' && (
              <span className="badge badge-success data-source-badge">Live API</span>
            )}
            {creator.dataSource === 'scraped' && (
              <span className="badge badge-primary data-source-badge">Live Scraped</span>
            )}
            {creator.dataSource === 'simulated' && (
              <span className="badge badge-secondary data-source-badge">Simulated</span>
            )}
          </div>

          <div className="profile-handle-row">
            <span className="profile-handle">@{creator.handle}</span>
            <div className="meta-loc-lang">
              <span className="meta-item"><MapPin size={14} /> {creator.country}</span>
              <span className="meta-item"><Globe size={14} /> {creator.language}</span>
            </div>
          </div>

          <p className="profile-bio">{creator.biography}</p>

          <div className="profile-niches">
            <span className="badge badge-primary">{creator.primaryNiche}</span>
            <span className="badge badge-secondary">{creator.secondaryNiche}</span>
            <span className="badge badge-warning"><Activity size={12} /> {creator.tone}</span>
          </div>
        </div>

        {/* Dashboard CTA Actions */}
        <div className="profile-actions-panel">
          <div className="bookmark-dropdown-container">
            <button 
              className={`btn btn-secondary action-btn ${savedCollections.length > 0 ? 'saved' : ''}`}
              onClick={() => setShowFolderDropdown(!showFolderDropdown)}
            >
              <Bookmark size={16} />
              <span>{savedCollections.length > 0 ? 'Saved' : 'Save to Folder'}</span>
            </button>

            {showFolderDropdown && (
              <div className="bookmark-dropdown glass-card">
                <h4>Collections</h4>
                <div className="folder-list">
                  {Object.keys(collections).map(folderName => {
                    const isSaved = collections[folderName].includes(creator.handle);
                    return (
                      <label key={folderName} className="folder-item">
                        <input
                          type="checkbox"
                          checked={isSaved}
                          onChange={() => {
                            if (isSaved) {
                              removeFromCollection(folderName, creator.handle);
                            } else {
                              saveToCollection(folderName, creator.handle);
                            }
                          }}
                        />
                        <span>{folderName}</span>
                      </label>
                    );
                  })}
                </div>
                
                <form onSubmit={handleCreateFolderSubmit} className="new-folder-form">
                  <input
                    type="text"
                    placeholder="New folder..."
                    value={newFolderName}
                    onChange={(e) => setNewFolderName(e.target.value)}
                    className="input-base"
                  />
                  <button type="submit" className="btn btn-primary">+</button>
                </form>
              </div>
            )}
          </div>

          <button 
            className={`btn btn-secondary action-btn ${isCompared ? 'compared' : ''}`}
            onClick={() => toggleCompare(creator)}
          >
            <ArrowLeftRight size={16} />
            <span>{isCompared ? 'Compared' : 'Compare'}</span>
          </button>

          <button className="btn btn-primary action-btn" onClick={() => setShowReport(true)}>
            <FileDown size={16} />
            <span>Generate Report</span>
          </button>
        </div>
      </div>

      {/* Tabs Selector */}
      <div className="dashboard-tabs-bar glass-card">
        <button 
          className={`tab-link-btn ${activeTab === 'overview' ? 'active' : ''}`}
          onClick={() => setActiveTab('overview')}
        >
          Overview & Charts
        </button>
        <button 
          className={`tab-link-btn ${activeTab === 'audience' ? 'active' : ''}`}
          onClick={() => setActiveTab('audience')}
        >
          Audience & Content
        </button>
        <button 
          className={`tab-link-btn ${activeTab === 'insights' ? 'active' : ''}`}
          onClick={() => setActiveTab('insights')}
        >
          AI SWOT Insights
        </button>
        <button 
          className={`tab-link-btn ${activeTab === 'content' ? 'active' : ''}`}
          onClick={() => setActiveTab('content')}
        >
          Recent Content ({creator.posts.length})
        </button>
      </div>

      {/* Tab Panels */}
      <div className="tab-panels-content">
        
        {/* TAB 1: OVERVIEW */}
        {activeTab === 'overview' && (
          <div className="tab-panel overview-tab-grid grid-cols-12 anim-fade-in">
            {/* Core Stats */}
            <div className="col-span-12 stats-cards-row">
              <div className="stat-summary-card glass-card">
                <span className="stat-card-title">Followers / Subs</span>
                <h3>{formatNumber(creator.followers)}</h3>
                <span className="badge badge-success stat-compare-badge">Excellent</span>
              </div>
              
              <div className="stat-summary-card glass-card">
                <span className="stat-card-title">Engagement Rate</span>
                <h3>{creator.engagementRate}%</h3>
                <span className="badge badge-primary stat-compare-badge">
                  {creator.engagementRate > 3 ? 'Above Average' : 'Healthy'}
                </span>
              </div>

              <div className="stat-summary-card glass-card">
                <span className="stat-card-title">
                  {creator.platform === 'youtube' ? 'Avg Video Views' : 'Avg Feed Likes'}
                </span>
                <h3>{creator.platform === 'youtube' ? formatNumber(creator.avgViews) : formatNumber(creator.avgLikes)}</h3>
                <span className="badge badge-success stat-compare-badge">Good Ratio</span>
              </div>

              <div className="stat-summary-card glass-card">
                <span className="stat-card-title">Posting Frequency</span>
                <h3>{creator.platform === 'youtube' ? '1.5 videos / wk' : '4.2 posts / wk'}</h3>
                <span className="badge badge-warning stat-compare-badge">Consistent</span>
              </div>
            </div>

            {/* Custom SVG Growth Chart */}
            <div className="col-span-8 chart-card glass-card">
              <div className="chart-header">
                <h3>Follower Growth History</h3>
                <span className="chart-subtitle">Monthly growth trajectory (past 6 months)</span>
              </div>
              
              <div className="svg-chart-container">
                <svg viewBox="0 0 500 220" className="custom-svg-chart">
                  <defs>
                    <linearGradient id="chartGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#6366f1" stopOpacity="0.3"/>
                      <stop offset="100%" stopColor="#6366f1" stopOpacity="0.0"/>
                    </linearGradient>
                  </defs>
                  
                  {/* Grid Lines */}
                  <line x1="30" y1="20" x2="480" y2="20" stroke="rgba(255,255,255,0.05)" />
                  <line x1="30" y1="70" x2="480" y2="70" stroke="rgba(255,255,255,0.05)" />
                  <line x1="30" y1="120" x2="480" y2="120" stroke="rgba(255,255,255,0.05)" />
                  <line x1="30" y1="170" x2="480" y2="170" stroke="rgba(255,255,255,0.05)" />
                  
                  {/* Area */}
                  <path 
                    d="M 30 180 Q 110 130 200 110 T 380 50 T 480 30 L 480 180 Z" 
                    fill="url(#chartGrad)" 
                  />
                  
                  {/* Line */}
                  <path 
                    d="M 30 180 Q 110 130 200 110 T 380 50 T 480 30" 
                    fill="none" 
                    stroke="var(--primary)" 
                    strokeWidth="3" 
                  />

                  {/* Dots */}
                  <circle cx="30" cy="180" r="4" fill="#6366f1" stroke="#fff" strokeWidth="2" />
                  <circle cx="120" cy="142" r="4" fill="#6366f1" stroke="#fff" strokeWidth="2" />
                  <circle cx="210" cy="108" r="4" fill="#6366f1" stroke="#fff" strokeWidth="2" />
                  <circle cx="300" cy="85" r="4" fill="#6366f1" stroke="#fff" strokeWidth="2" />
                  <circle cx="390" cy="48" r="4" fill="#6366f1" stroke="#fff" strokeWidth="2" />
                  <circle cx="480" cy="30" r="4" fill="#6366f1" stroke="#fff" strokeWidth="2" />
                  
                  {/* Labels */}
                  <text x="30" y="195" fill="var(--text-muted)" fontSize="9" textAnchor="middle">Jan</text>
                  <text x="120" y="195" fill="var(--text-muted)" fontSize="9" textAnchor="middle">Feb</text>
                  <text x="210" y="195" fill="var(--text-muted)" fontSize="9" textAnchor="middle">Mar</text>
                  <text x="300" y="195" fill="var(--text-muted)" fontSize="9" textAnchor="middle">Apr</text>
                  <text x="390" y="195" fill="var(--text-muted)" fontSize="9" textAnchor="middle">May</text>
                  <text x="480" y="195" fill="var(--text-muted)" fontSize="9" textAnchor="middle">Jun</text>
                </svg>
              </div>
            </div>

            {/* Custom SVG Engagement Bar Chart */}
            <div className="col-span-4 chart-card glass-card">
              <div className="chart-header">
                <h3>Engagement Rate Spikes</h3>
                <span className="chart-subtitle">Weekly variations (%)</span>
              </div>

              <div className="svg-chart-container">
                <svg viewBox="0 0 250 220" className="custom-svg-chart">
                  {/* Grid Lines */}
                  <line x1="20" y1="20" x2="230" y2="20" stroke="rgba(255,255,255,0.05)" />
                  <line x1="20" y1="95" x2="230" y2="95" stroke="rgba(255,255,255,0.05)" />
                  <line x1="20" y1="170" x2="230" y2="170" stroke="rgba(255,255,255,0.05)" />

                  {/* Bars */}
                  {/* Bar 1 */}
                  <rect x="35" y={170 - (creator.engagementRate * 12)} width="20" height={creator.engagementRate * 12} rx="3" fill="var(--secondary)" />
                  <text x="45" y="185" fill="var(--text-muted)" fontSize="9" textAnchor="middle">W1</text>
                  {/* Bar 2 */}
                  <rect x="85" y={170 - ((creator.engagementRate * 1.2) * 12)} width="20" height={(creator.engagementRate * 1.2) * 12} rx="3" fill="var(--primary)" />
                  <text x="95" y="185" fill="var(--text-muted)" fontSize="9" textAnchor="middle">W2</text>
                  {/* Bar 3 */}
                  <rect x="135" y={170 - ((creator.engagementRate * 0.8) * 12)} width="20" height={(creator.engagementRate * 0.8) * 12} rx="3" fill="var(--accent)" />
                  <text x="145" y="185" fill="var(--text-muted)" fontSize="9" textAnchor="middle">W3</text>
                  {/* Bar 4 */}
                  <rect x="185" y={170 - ((creator.engagementRate * 1.1) * 12)} width="20" height={(creator.engagementRate * 1.1) * 12} rx="3" fill="var(--secondary)" />
                  <text x="195" y="185" fill="var(--text-muted)" fontSize="9" textAnchor="middle">W4</text>
                </svg>
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: AUDIENCE & CONTENT */}
        {activeTab === 'audience' && (
          <div className="tab-panel audience-tab-grid grid-cols-12 anim-fade-in">
            {/* Branding Affinity */}
            <div className="col-span-6 metrics-detail-card glass-card">
              <h3>Brand Affinity & Tagging</h3>
              <p className="card-desc">Most frequently tag-mentioned commercial partners and users.</p>
              
              <div className="brands-list-container">
                <div className="list-section">
                  <h4>Mentioned Brands</h4>
                  <div className="flex-tags">
                    {creator.brands.map(brand => (
                      <span key={brand} className="badge badge-primary brand-tag">{brand}</span>
                    ))}
                  </div>
                </div>

                <div className="list-section">
                  <h4>Frequently Tagged Creators</h4>
                  <div className="flex-tags">
                    {creator.taggedUsers.map(user => (
                      <span key={user} className="badge badge-secondary brand-tag">{user}</span>
                    ))}
                  </div>
                </div>

                <div className="list-section">
                  <h4>Primary Hashtags</h4>
                  <div className="flex-tags">
                    {creator.hashtags.map(tag => (
                      <span key={tag} className="hashtag-item">{tag}</span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Posting Schedule */}
            <div className="col-span-6 metrics-detail-card glass-card">
              <h3>Content & Timing Insights</h3>
              <p className="card-desc">Scheduling benchmarks compiled from historical engagement weights.</p>

              <div className="posting-timing-metrics">
                <div className="timing-metric-row">
                  <div className="timing-icon-box">
                    <Calendar size={20} className="text-glow" />
                  </div>
                  <div className="timing-info">
                    <span className="timing-label">Best Estimated Posting Time</span>
                    <h4>{creator.bestPostTime}</h4>
                  </div>
                </div>

                <div className="timing-stats-grid">
                  <div className="t-stat">
                    <span className="t-label">Posting Quality Score</span>
                    <span className="t-val">{creator.qualityScore} / 100</span>
                  </div>
                  <div className="t-stat">
                    <span className="t-label">Posting Consistency Index</span>
                    <span className="t-val">{creator.consistencyScore}%</span>
                  </div>
                  <div className="t-stat">
                    <span className="t-label">Communication Tone</span>
                    <span className="t-val">{creator.tone}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: AI INSIGHTS */}
        {activeTab === 'insights' && (
          <div className="tab-panel insights-tab-grid grid-cols-12 anim-fade-in">
            {/* AI Scores Summary */}
            <div className="col-span-4 score-dials-card glass-card">
              <h3>System Quality Analysis</h3>
              
              <div className="creator-score-dial-wrapper">
                <div className="dial-glow"></div>
                <div className="dial-value">
                  <h2>{creator.creatorScore}</h2>
                  <span>CREATOR SCORE</span>
                </div>
              </div>

              <div className="sub-scores-panel">
                <div className="sub-score-item">
                  <span>Brand Safety Score</span>
                  <div className="progress-bg">
                    <div className="progress-bar accent-green" style={{ width: `${creator.safetyScore}%` }}></div>
                  </div>
                  <span className="sub-score-num">{creator.safetyScore}%</span>
                </div>

                <div className="sub-score-item">
                  <span>Profile Consistency</span>
                  <div className="progress-bg">
                    <div className="progress-bar" style={{ width: `${creator.consistencyScore}%` }}></div>
                  </div>
                  <span className="sub-score-num">{creator.consistencyScore}%</span>
                </div>
              </div>
            </div>

            {/* SWOT & AI Paragraph Summaries */}
            <div className="col-span-8 swot-insights-card glass-card">
              <h3>AI Synthesis Audit</h3>
              
              <div className="ai-paragraphs">
                <p><strong>Who they are: </strong>{creator.insights.whoTheyAre}</p>
                <p><strong>Target Audience: </strong>{creator.insights.audienceDetails}</p>
                <p><strong>Brand Suitability: </strong>{creator.insights.collaborationSuitability}</p>
              </div>

              <div className="swot-checklist grid-cols-12">
                <div className="col-span-6 swot-item strengths">
                  <h4>Strengths & Pros</h4>
                  <ul>
                    {creator.insights.pros.map((pro, i) => <li key={i}>{pro}</li>)}
                  </ul>
                </div>

                <div className="col-span-6 swot-item weaknesses">
                  <h4>Weaknesses & Opportunities</h4>
                  <ul>
                    {creator.insights.cons.map((con, i) => <li key={i}>{con}</li>)}
                    {creator.insights.growthOpportunities.slice(0, 1).map((opp, i) => <li key={i}>Opportunity: {opp}</li>)}
                  </ul>
                </div>
              </div>

              {/* Growth Predictions */}
              <div className="growth-predictions-row">
                <h4>6 & 12 Month AI Growth Forecast</h4>
                <div className="prediction-boxes">
                  <div className="predict-box">
                    <span className="predict-time">6 Months</span>
                    <h3>{formatNumber(creator.projected6Months)}</h3>
                    <span className="predict-percentage text-glow">+{creator.monthlyGrowthRate * 6}% growth</span>
                  </div>
                  <div className="predict-box">
                    <span className="predict-time">12 Months</span>
                    <h3>{formatNumber(creator.projected12Months)}</h3>
                    <span className="predict-percentage text-glow">+{creator.monthlyGrowthRate * 12}% growth</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 4: RECENT CONTENT */}
        {activeTab === 'content' && (
          <div className="tab-panel content-grid-panel anim-fade-in">
            <div className="content-grid-wrapper">
              {creator.posts.map(post => (
                <div key={post.id} className="content-post-card glass-card">
                  <div className="post-thumbnail-wrapper">
                    <img src={post.thumbnail} alt={post.title} className="post-thumbnail" />
                    <span className="post-type-badge">{post.type}</span>
                  </div>
                  
                  <div className="post-content-info">
                    <p className="post-caption-title">{post.title}</p>
                    <span className="post-date-tag">{post.date}</span>
                    
                    <div className="post-interaction-stats">
                      <span className="p-stat"><Heart size={14} /> {formatNumber(post.likes)}</span>
                      <span className="p-stat"><MessageSquare size={14} /> {formatNumber(post.comments)}</span>
                      {creator.platform === 'youtube' && (
                        <span className="p-stat"><Eye size={14} /> {formatNumber(post.views)}</span>
                      )}
                      <span className="p-stat er-stat text-glow">{post.engagementRate}% ER</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

      </div>

      {showReport && (
        <ReportModal creator={creator} onClose={() => setShowReport(false)} />
      )}

      <style>{`
        .empty-dashboard-container {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 1.5rem;
          padding: 6rem 2rem;
          text-align: center;
          max-width: 600px;
          margin: 3rem auto;
        }

        .icon-warning {
          color: var(--accent);
          filter: drop-shadow(0 0 10px rgba(244, 63, 94, 0.4));
        }

        .dashboard-container {
          display: flex;
          flex-direction: column;
          gap: 2rem;
          width: 100%;
        }

        /* Profile Header Card */
        .profile-header-card {
          display: flex;
          align-items: flex-start;
          gap: 2rem;
          padding: 2.25rem;
          position: relative;
        }

        .profile-avatar-wrapper {
          position: relative;
          flex-shrink: 0;
        }

        .profile-avatar {
          width: 120px;
          height: 120px;
          border-radius: var(--radius-md);
          object-fit: cover;
          border: 2px solid var(--primary);
          box-shadow: var(--shadow-glow);
        }

        .platform-badge-circle {
          position: absolute;
          bottom: -8px;
          right: -8px;
          width: 32px;
          height: 32px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
          border: 2px solid var(--bg-primary);
        }

        .platform-badge-circle.instagram { background: #e1306c; }
        .platform-badge-circle.youtube { background: #ff0000; }

        .profile-info-content {
          flex-grow: 1;
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
        }

        .profile-name-row {
          display: flex;
          align-items: center;
          gap: 0.75rem;
        }

        .profile-name-row h2 {
          font-size: 1.85rem;
          font-weight: 800;
        }

        .icon-verified {
          color: #38bdf8;
          fill: rgba(56, 189, 248, 0.15);
        }

        .platform-text-badge {
          font-size: 0.65rem;
        }
        
        .platform-text-badge.instagram { background: rgba(225, 48, 108, 0.15); color: #f472b6; border-color: rgba(225, 48, 108, 0.2); }
        .platform-text-badge.youtube { background: rgba(255, 0, 0, 0.15); color: #f87171; border-color: rgba(255, 0, 0, 0.2); }

        .data-source-badge {
          font-size: 0.65rem;
          margin-left: 0.25rem;
        }

        .profile-handle-row {
          display: flex;
          align-items: center;
          gap: 1rem;
        }

        .profile-handle {
          color: var(--primary);
          font-weight: 700;
          font-size: 1.05rem;
        }

        .meta-loc-lang {
          display: flex;
          gap: 0.75rem;
        }

        .meta-item {
          display: inline-flex;
          align-items: center;
          gap: 0.25rem;
          font-size: 0.8rem;
          color: var(--text-muted);
        }

        .profile-bio {
          font-size: 0.9rem;
          color: var(--text-secondary);
          max-width: 650px;
          line-height: 1.5;
        }

        .profile-niches {
          display: flex;
          gap: 0.5rem;
          margin-top: 0.5rem;
          flex-wrap: wrap;
        }

        /* Actions Panel */
        .profile-actions-panel {
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
          width: 200px;
          flex-shrink: 0;
        }

        .action-btn {
          width: 100%;
          padding: 0.65rem 1rem;
          font-size: 0.85rem;
        }

        .action-btn.saved {
          background: rgba(16, 185, 129, 0.15);
          color: #34d399;
          border-color: rgba(16, 185, 129, 0.25);
        }

        .action-btn.compared {
          background: rgba(168, 85, 247, 0.15);
          color: #c084fc;
          border-color: rgba(168, 85, 247, 0.25);
        }

        /* Bookmark Dropdown */
        .bookmark-dropdown-container {
          position: relative;
          width: 100%;
        }

        .bookmark-dropdown {
          position: absolute;
          top: 45px;
          right: 0;
          width: 240px;
          padding: 1rem;
          z-index: 10;
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
        }

        .bookmark-dropdown h4 {
          font-size: 0.85rem;
          border-bottom: 1px solid var(--card-border);
          padding-bottom: 0.5rem;
        }

        .folder-list {
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
          max-height: 120px;
          overflow-y: auto;
        }

        .folder-item {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          font-size: 0.8rem;
          cursor: pointer;
          color: var(--text-secondary);
        }

        .folder-item input {
          accent-color: var(--primary);
        }

        .new-folder-form {
          display: flex;
          gap: 0.35rem;
          border-top: 1px solid var(--card-border);
          padding-top: 0.5rem;
        }

        .new-folder-form input {
          flex-grow: 1;
          padding: 0.35rem 0.5rem;
          font-size: 0.75rem;
        }

        .new-folder-form button {
          padding: 0.25rem 0.65rem;
        }

        /* Tabs */
        .dashboard-tabs-bar {
          display: flex;
          padding: 0.35rem;
          border-radius: var(--radius-sm);
        }

        .tab-link-btn {
          flex-grow: 1;
          background: transparent;
          border: none;
          color: var(--text-secondary);
          padding: 0.75rem 1rem;
          font-family: var(--font-display);
          font-weight: 600;
          font-size: 0.95rem;
          cursor: pointer;
          border-radius: 6px;
          transition: all 0.2s ease;
        }

        .tab-link-btn:hover {
          color: var(--text-primary);
          background: rgba(255, 255, 255, 0.02);
        }

        .tab-link-btn.active {
          color: white;
          background: var(--primary);
          box-shadow: 0 4px 12px rgba(99, 102, 241, 0.2);
        }

        /* Overview Tab Grid */
        .stats-cards-row {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 1.5rem;
        }

        .stat-summary-card {
          padding: 1.5rem;
          display: flex;
          flex-direction: column;
          gap: 0.35rem;
          position: relative;
        }

        .stat-card-title {
          font-size: 0.78rem;
          font-weight: 600;
          color: var(--text-muted);
          text-transform: uppercase;
        }

        .stat-summary-card h3 {
          font-size: 1.85rem;
          font-weight: 800;
        }

        .stat-compare-badge {
          align-self: flex-start;
          font-size: 0.62rem;
          margin-top: 0.25rem;
        }

        .chart-card {
          padding: 1.5rem;
          display: flex;
          flex-direction: column;
          gap: 1.25rem;
        }

        .chart-header {
          display: flex;
          flex-direction: column;
        }

        .chart-header h3 {
          font-size: 1.1rem;
        }

        .chart-subtitle {
          font-size: 0.8rem;
          color: var(--text-muted);
        }

        .svg-chart-container {
          width: 100%;
          padding-top: 0.5rem;
        }

        .custom-svg-chart {
          width: 100%;
          height: auto;
          overflow: visible;
        }

        /* Audience & Content Tab */
        .metrics-detail-card {
          padding: 1.75rem;
          display: flex;
          flex-direction: column;
          gap: 1.25rem;
        }

        .card-desc {
          font-size: 0.82rem;
          color: var(--text-muted);
          margin-top: -1rem;
        }

        .brands-list-container {
          display: flex;
          flex-direction: column;
          gap: 1.25rem;
        }

        .list-section {
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
        }

        .list-section h4 {
          font-size: 0.85rem;
          color: var(--text-secondary);
        }

        .flex-tags {
          display: flex;
          gap: 0.5rem;
          flex-wrap: wrap;
        }

        .brand-tag {
          font-size: 0.75rem;
          padding: 0.35rem 0.75rem;
        }

        .hashtag-item {
          font-size: 0.8rem;
          font-weight: 600;
          color: var(--primary);
        }

        .posting-timing-metrics {
          display: flex;
          flex-direction: column;
          gap: 2rem;
        }

        .timing-metric-row {
          display: flex;
          align-items: center;
          gap: 1rem;
          background: rgba(255, 255, 255, 0.02);
          padding: 1.25rem;
          border-radius: var(--radius-sm);
          border: 1px solid var(--card-border);
        }

        .timing-icon-box {
          width: 44px;
          height: 44px;
          background: rgba(99, 102, 241, 0.1);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          color: var(--primary);
        }

        .timing-info {
          display: flex;
          flex-direction: column;
        }

        .timing-label {
          font-size: 0.75rem;
          color: var(--text-muted);
        }

        .timing-stats-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 1rem;
        }

        .t-stat {
          background: rgba(255, 255, 255, 0.01);
          border: 1px solid var(--card-border);
          border-radius: var(--radius-sm);
          padding: 1rem;
          display: flex;
          flex-direction: column;
          gap: 0.25rem;
        }

        .t-label {
          font-size: 0.7rem;
          color: var(--text-muted);
        }

        .t-val {
          font-size: 0.95rem;
          font-weight: 700;
          color: var(--primary);
        }

        /* AI SWOT Insights Tab */
        .score-dials-card {
          padding: 1.75rem;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 2rem;
        }

        .creator-score-dial-wrapper {
          position: relative;
          width: 140px;
          height: 140px;
          border-radius: 50%;
          border: 6px solid var(--card-border);
          display: flex;
          align-items: center;
          justify-content: center;
          background: rgba(99, 102, 241, 0.02);
        }

        .dial-glow {
          position: absolute;
          width: 100%;
          height: 100%;
          border-radius: 50%;
          border: 6px solid transparent;
          border-top-color: var(--primary);
          border-right-color: var(--secondary);
          animation: spin-slow 10s linear infinite;
        }

        .dial-value {
          text-align: center;
          z-index: 1;
        }

        .dial-value h2 {
          font-size: 2.85rem;
          font-weight: 800;
          line-height: 1;
          color: white;
          text-shadow: var(--shadow-glow);
        }

        .dial-value span {
          font-size: 0.6rem;
          font-weight: 800;
          color: var(--text-muted);
          letter-spacing: 0.05em;
        }

        .sub-scores-panel {
          width: 100%;
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }

        .sub-score-item {
          display: flex;
          flex-direction: column;
          gap: 0.35rem;
          font-size: 0.8rem;
        }

        .progress-bg {
          width: 100%;
          height: 6px;
          background: rgba(255,255,255,0.05);
          border-radius: 10px;
          overflow: hidden;
        }

        .progress-bar {
          height: 100%;
          background: var(--primary);
          border-radius: 10px;
        }

        .progress-bar.accent-green {
          background: var(--accent-green);
        }

        .sub-score-num {
          align-self: flex-end;
          font-weight: 700;
          font-size: 0.75rem;
          color: var(--text-secondary);
        }

        .swot-insights-card {
          padding: 1.75rem;
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
        }

        .ai-paragraphs {
          font-size: 0.88rem;
          color: var(--text-secondary);
          line-height: 1.6;
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
          background: rgba(255,255,255,0.01);
          padding: 1.25rem;
          border-radius: var(--radius-sm);
          border: 1px solid var(--card-border);
        }

        .swot-checklist {
          gap: 1rem;
        }

        .swot-item {
          background: rgba(255,255,255,0.02);
          border: 1px solid var(--card-border);
          border-radius: var(--radius-sm);
          padding: 1rem;
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
        }

        .swot-item h4 {
          font-size: 0.9rem;
          font-weight: 700;
        }

        .swot-item.strengths h4 { color: var(--accent-green); }
        .swot-item.weaknesses h4 { color: var(--accent); }

        .swot-item ul {
          list-style: none;
          padding-left: 0.25rem;
          display: flex;
          flex-direction: column;
          gap: 0.35rem;
        }

        .swot-item li {
          font-size: 0.78rem;
          color: var(--text-secondary);
          line-height: 1.35;
          position: relative;
          padding-left: 0.85rem;
        }

        .swot-item li::before {
          content: '•';
          position: absolute;
          left: 0;
          color: var(--primary);
        }

        .growth-predictions-row {
          border-top: 1px solid var(--card-border);
          padding-top: 1.25rem;
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
        }

        .growth-predictions-row h4 {
          font-size: 0.95rem;
        }

        .prediction-boxes {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 1rem;
        }

        .predict-box {
          background: linear-gradient(135deg, rgba(99,102,241,0.03) 0%, rgba(168,85,247,0.03) 100%);
          border: 1px solid var(--card-border);
          border-radius: var(--radius-sm);
          padding: 1rem;
          text-align: center;
          display: flex;
          flex-direction: column;
          gap: 0.25rem;
        }

        .predict-time {
          font-size: 0.75rem;
          color: var(--text-muted);
          text-transform: uppercase;
        }

        .predict-box h3 {
          font-size: 1.5rem;
        }

        .predict-percentage {
          font-size: 0.75rem;
          color: var(--accent-green);
          font-weight: 700;
        }

        /* Recent Content Grid */
        .content-grid-wrapper {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 1.5rem;
        }

        .content-post-card {
          overflow: hidden;
          padding: 0;
          display: flex;
          flex-direction: column;
          height: 100%;
        }

        .post-thumbnail-wrapper {
          position: relative;
          width: 100%;
          height: 180px;
          background: var(--bg-tertiary);
          overflow: hidden;
        }

        .post-thumbnail {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.3s ease;
        }

        .content-post-card:hover .post-thumbnail {
          transform: scale(1.05);
        }

        .post-type-badge {
          position: absolute;
          bottom: 10px;
          left: 10px;
          background: rgba(10, 11, 16, 0.75);
          backdrop-filter: blur(4px);
          color: white;
          font-size: 0.65rem;
          font-weight: 700;
          padding: 0.25rem 0.5rem;
          border-radius: 4px;
          text-transform: uppercase;
        }

        .post-content-info {
          padding: 1.25rem;
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
          flex-grow: 1;
        }

        .post-caption-title {
          font-size: 0.85rem;
          line-height: 1.4;
          font-weight: 600;
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
          color: var(--text-primary);
        }

        .post-date-tag {
          font-size: 0.72rem;
          color: var(--text-muted);
        }

        .post-interaction-stats {
          border-top: 1px solid var(--card-border);
          padding-top: 0.75rem;
          margin-top: auto;
          display: flex;
          align-items: center;
          gap: 0.75rem;
          font-size: 0.78rem;
          color: var(--text-secondary);
        }

        .p-stat {
          display: flex;
          align-items: center;
          gap: 0.25rem;
        }

        .er-stat {
          margin-left: auto;
          color: var(--primary);
          font-weight: 700;
        }

        @media (max-width: 1024px) {
          .stats-cards-row {
            grid-template-columns: repeat(2, 1fr);
          }
          .content-grid-wrapper {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media (max-width: 768px) {
          .profile-header-card {
            flex-direction: column;
            align-items: center;
            text-align: center;
          }
          .profile-avatar-wrapper {
            margin-bottom: 0.5rem;
          }
          .profile-name-row, .profile-handle-row {
            justify-content: center;
          }
          .profile-actions-panel {
            width: 100%;
            margin-top: 1rem;
          }
          .stats-cards-row {
            grid-template-columns: 1fr;
          }
          .content-grid-wrapper {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </div>
  );
}
