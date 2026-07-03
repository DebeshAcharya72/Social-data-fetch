import React, { useState, useContext } from 'react';
import { AppContext } from '../context/AppContext';
import { POPULAR_INFLUENCERS } from '../data/sampleData';
import { Search, Compass, CheckCircle2, ArrowRight, Filter, Eye } from 'lucide-react';
import { Instagram, Youtube } from './BrandIcons';

const CATEGORIES = ['All', 'Technology', 'Gaming', 'Fashion', 'Fitness', 'Travel', 'Food', 'Finance', 'Music'];

export default function Discovery() {
  const { performSearch, toggleCompare, compareList } = useContext(AppContext);
  
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedPlatform, setSelectedPlatform] = useState('all');
  const [followerRange, setFollowerRange] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  const formatFollowers = (count) => {
    if (count >= 1000000) return `${(count / 1000000).toFixed(1)}M`;
    if (count >= 1000) return `${(count / 1000).toFixed(0)}K`;
    return count;
  };

  // Filtering Logic
  const filteredInfluencers = POPULAR_INFLUENCERS.filter(creator => {
    // Category check
    if (selectedCategory !== 'All' && creator.primaryNiche !== selectedCategory && creator.secondaryNiche !== selectedCategory) {
      return false;
    }
    // Platform check
    if (selectedPlatform !== 'all' && creator.platform !== selectedPlatform) {
      return false;
    }
    // Follower check
    if (followerRange !== 'all') {
      const size = creator.followers;
      if (followerRange === 'nano' && size >= 50000) return false;
      if (followerRange === 'micro' && (size < 50000 || size >= 500000)) return false;
      if (followerRange === 'macro' && (size < 500000 || size >= 5000000)) return false;
      if (followerRange === 'mega' && size < 5000000) return false;
    }
    // Text search check
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      return (
        creator.displayName.toLowerCase().includes(q) ||
        creator.handle.toLowerCase().includes(q) ||
        creator.biography.toLowerCase().includes(q)
      );
    }
    return true;
  });

  return (
    <div className="discovery-container anim-fade-in">
      <div className="discovery-header">
        <h1 className="page-title">Creator Discovery Matrix</h1>
        <p className="page-subtitle">Browse pre-indexed popular creators or apply micro-targeting filters.</p>
      </div>

      {/* Category Pills */}
      <div className="categories-pills-bar glass-card">
        {CATEGORIES.map(cat => (
          <button
            key={cat}
            className={`pill-btn ${selectedCategory === cat ? 'active' : ''}`}
            onClick={() => setSelectedCategory(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Filter Options Layout */}
      <div className="discovery-layout grid-cols-12">
        {/* Left Side Filters Pane */}
        <div className="col-span-3 filters-pane-card glass-card">
          <div className="filters-header">
            <Filter size={16} />
            <h3>Targeting Filters</h3>
          </div>

          <div className="filter-section">
            <h4>Search Profiles</h4>
            <div className="search-box-filter">
              <Search size={16} className="filter-search-icon" />
              <input
                type="text"
                placeholder="Name, bio, handle..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="input-base"
              />
            </div>
          </div>

          <div className="filter-section">
            <h4>Social Platform</h4>
            <div className="platform-radio-group">
              <button 
                className={`platform-toggle-btn ${selectedPlatform === 'all' ? 'active' : ''}`}
                onClick={() => setSelectedPlatform('all')}
              >
                All
              </button>
              <button 
                className={`platform-toggle-btn ${selectedPlatform === 'instagram' ? 'active' : ''}`}
                onClick={() => setSelectedPlatform('instagram')}
              >
                <Instagram size={14} className="icon-instagram" /> Instagram
              </button>
              <button 
                className={`platform-toggle-btn ${selectedPlatform === 'youtube' ? 'active' : ''}`}
                onClick={() => setSelectedPlatform('youtube')}
              >
                <Youtube size={14} className="icon-youtube" /> YouTube
              </button>
            </div>
          </div>

          <div className="filter-section">
            <h4>Audience Tier</h4>
            <select 
              value={followerRange} 
              onChange={(e) => setFollowerRange(e.target.value)}
              className="input-base select-filter"
            >
              <option value="all">All Tiers</option>
              <option value="nano">Nano (&lt; 50K)</option>
              <option value="micro">Micro (50K - 500K)</option>
              <option value="macro">Macro (500K - 5M)</option>
              <option value="mega">Mega (&gt; 5M)</option>
            </select>
          </div>
        </div>

        {/* Right Side Influencers Grid */}
        <div className="col-span-9 influencers-grid-pane">
          {filteredInfluencers.length === 0 ? (
            <div className="no-results-card glass-card">
              <Compass size={40} className="icon-muted" />
              <h3>No Creators Match Criteria</h3>
              <p>Try resetting filters or search terms.</p>
            </div>
          ) : (
            <div className="discovery-cards-grid">
              {filteredInfluencers.map(creator => {
                const isCompared = compareList.some(item => item.handle.toLowerCase() === creator.handle.toLowerCase());
                return (
                  <div key={creator.handle} className="discovery-card glass-card">
                    <div className="card-avatar-wrapper">
                      <img src={creator.avatar} alt={creator.displayName} className="card-avatar" />
                      <div className={`card-platform-badge ${creator.platform}`}>
                        {creator.platform === 'instagram' ? <Instagram size={12} /> : <Youtube size={12} />}
                      </div>
                    </div>

                    <div className="card-info-header">
                      <div className="card-name-row">
                        <h4>{creator.displayName}</h4>
                        {creator.isVerified && <CheckCircle2 size={14} className="icon-verified" />}
                      </div>
                      <span className="card-handle">@{creator.handle}</span>
                    </div>

                    <p className="card-bio-snippet">{creator.biography}</p>

                    <div className="card-stats-row">
                      <div className="card-stat">
                        <span className="c-stat-label">Followers</span>
                        <span className="c-stat-val">{formatFollowers(creator.followers)}</span>
                      </div>
                      <div className="card-stat">
                        <span className="c-stat-label">Engagement</span>
                        <span className="c-stat-val text-glow">{creator.engagementRate}%</span>
                      </div>
                      <div className="card-stat font-score">
                        <span className="c-stat-label">Score</span>
                        <span className="c-stat-val">{creator.creatorScore}</span>
                      </div>
                    </div>

                    <div className="card-footer-actions">
                      <label className="compare-checkbox-label">
                        <input
                          type="checkbox"
                          checked={isCompared}
                          onChange={() => toggleCompare(creator)}
                        />
                        <span>Compare</span>
                      </label>

                      <button 
                        className="btn btn-secondary btn-card-analyze"
                        onClick={() => performSearch(creator.handle)}
                      >
                        Analyze <ArrowRight size={12} />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>

      <style>{`
        .discovery-container {
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
          width: 100%;
        }

        .categories-pills-bar {
          display: flex;
          gap: 0.5rem;
          padding: 0.5rem;
          overflow-x: auto;
          scrollbar-width: none; /* Hide scrollbar for category pills bar */
        }
        
        .categories-pills-bar::-webkit-scrollbar {
          display: none;
        }

        .pill-btn {
          background: transparent;
          border: none;
          color: var(--text-secondary);
          padding: 0.5rem 1.25rem;
          border-radius: var(--radius-sm);
          font-family: var(--font-display);
          font-weight: 600;
          font-size: 0.88rem;
          cursor: pointer;
          white-space: nowrap;
          transition: all 0.2s ease;
        }

        .pill-btn:hover {
          color: var(--text-primary);
          background: rgba(255, 255, 255, 0.02);
        }

        .pill-btn.active {
          color: white;
          background: var(--primary);
          box-shadow: 0 2px 10px rgba(99, 102, 241, 0.25);
        }

        /* Filter Pane */
        .filters-pane-card {
          padding: 1.5rem;
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
          height: fit-content;
        }

        .filters-header {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          border-bottom: 1px solid var(--card-border);
          padding-bottom: 0.75rem;
          color: var(--primary);
        }

        .filters-header h3 {
          font-size: 1rem;
          color: var(--text-primary);
        }

        .filter-section {
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
        }

        .filter-section h4 {
          font-size: 0.75rem;
          font-weight: 700;
          color: var(--text-muted);
          text-transform: uppercase;
          letter-spacing: 0.03em;
        }

        .search-box-filter {
          position: relative;
          width: 100%;
        }

        .filter-search-icon {
          position: absolute;
          left: 10px;
          top: 11px;
          color: var(--text-muted);
        }

        .search-box-filter input {
          width: 100%;
          padding-left: 2.25rem;
          font-size: 0.85rem;
        }

        .platform-radio-group {
          display: flex;
          flex-direction: column;
          gap: 0.35rem;
        }

        .platform-toggle-btn {
          background: rgba(255,255,255,0.01);
          border: 1px solid var(--card-border);
          color: var(--text-secondary);
          padding: 0.5rem 0.75rem;
          border-radius: var(--radius-sm);
          cursor: pointer;
          font-size: 0.82rem;
          font-family: var(--font-sans);
          font-weight: 600;
          display: flex;
          align-items: center;
          gap: 0.5rem;
          transition: all 0.2s ease;
        }

        .platform-toggle-btn:hover {
          background: rgba(255,255,255,0.04);
          color: var(--text-primary);
        }

        .platform-toggle-btn.active {
          border-color: var(--primary);
          color: var(--primary);
          background: rgba(99, 102, 241, 0.05);
        }

        .select-filter {
          width: 100%;
          font-size: 0.85rem;
          background-color: var(--bg-tertiary);
        }

        /* Influencers List Grid */
        .discovery-cards-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 1.25rem;
        }

        .discovery-card {
          padding: 1.25rem;
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
        }

        .card-avatar-wrapper {
          position: relative;
          align-self: flex-start;
        }

        .card-avatar {
          width: 54px;
          height: 54px;
          border-radius: 8px;
          object-fit: cover;
          border: 1px solid var(--card-border);
        }

        .card-platform-badge {
          position: absolute;
          bottom: -4px;
          right: -4px;
          width: 18px;
          height: 18px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
        }

        .card-platform-badge.instagram { background: #e1306c; }
        .card-platform-badge.youtube { background: #ff0000; }

        .card-info-header {
          display: flex;
          flex-direction: column;
        }

        .card-name-row {
          display: flex;
          align-items: center;
          gap: 0.35rem;
        }

        .card-name-row h4 {
          font-size: 0.95rem;
          font-weight: 700;
        }

        .icon-verified {
          color: #38bdf8;
        }

        .card-handle {
          font-size: 0.75rem;
          color: var(--text-muted);
        }

        .card-bio-snippet {
          font-size: 0.78rem;
          color: var(--text-secondary);
          line-height: 1.4;
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
          min-height: 2.2rem;
        }

        .card-stats-row {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          background: rgba(255, 255, 255, 0.01);
          border: 1px solid var(--card-border);
          border-radius: var(--radius-sm);
          padding: 0.5rem;
          text-align: center;
        }

        .card-stat {
          display: flex;
          flex-direction: column;
          gap: 0.15rem;
        }

        .c-stat-label {
          font-size: 0.62rem;
          color: var(--text-muted);
          text-transform: uppercase;
        }

        .c-stat-val {
          font-size: 0.8rem;
          font-weight: 700;
        }

        .font-score .c-stat-val {
          color: var(--primary);
        }

        .card-footer-actions {
          display: flex;
          align-items: center;
          justify-content: space-between;
          border-top: 1px solid var(--card-border);
          padding-top: 0.75rem;
          margin-top: auto;
        }

        .compare-checkbox-label {
          display: flex;
          align-items: center;
          gap: 0.35rem;
          font-size: 0.75rem;
          cursor: pointer;
          color: var(--text-secondary);
        }

        .compare-checkbox-label input {
          accent-color: var(--primary);
        }

        .btn-card-analyze {
          padding: 0.45rem 0.75rem;
          font-size: 0.75rem;
        }

        .no-results-card {
          padding: 5rem 2rem;
          text-align: center;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 1rem;
        }

        .icon-muted {
          color: var(--text-muted);
        }

        @media (max-width: 1200px) {
          .discovery-cards-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media (max-width: 600px) {
          .discovery-cards-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </div>
  );
}
