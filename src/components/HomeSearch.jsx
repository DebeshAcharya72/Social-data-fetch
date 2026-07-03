import React, { useState, useContext, useEffect } from "react";
import { AppContext } from "../context/AppContext";
import { Search, Sparkles, History, ArrowRight } from "lucide-react";
import { Instagram, Youtube } from "./BrandIcons";
import { POPULAR_INFLUENCERS } from "../data/sampleData";

export default function HomeSearch() {
  const { performSearch, searchHistory, clearHistory } = useContext(AppContext);
  const [inputValue, setInputValue] = useState("");
  const [platformDetected, setPlatformDetected] = useState(null);

  // Platform auto-detection
  useEffect(() => {
    const val = inputValue.trim();
    if (!val) {
      setPlatformDetected(null);
      return;
    }

    if (
      val.includes("instagram.com") ||
      (val.startsWith("@") &&
        !val.includes("youtube.com") &&
        !val.includes("youtu.be") &&
        val.length < 30)
    ) {
      setPlatformDetected("instagram");
    } else if (
      val.includes("youtube.com") ||
      val.includes("youtu.be") ||
      val.startsWith("UC") ||
      (val.startsWith("@") && val.length > 25)
    ) {
      setPlatformDetected("youtube");
    } else {
      // Default guess
      setPlatformDetected(null);
    }
  }, [inputValue]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (inputValue.trim()) {
      performSearch(inputValue.trim());
    }
  };

  const handleQuickSearch = (handle, platform) => {
    const query =
      platform === "instagram"
        ? `@${handle}`
        : `https://youtube.com/@${handle}`;
    setInputValue(query);
    performSearch(query);
  };

  const formatFollowers = (count) => {
    if (count >= 1000000) return `${(count / 1000000).toFixed(1)}M`;
    if (count >= 1000) return `${(count / 1000).toFixed(0)}K`;
    return count;
  };

  return (
    <div className="home-search-container anim-fade-in">
      {/* Background Gradients */}
      <div className="radial-glow-1"></div>
      <div className="radial-glow-2"></div>

      <div className="hero-section">
        <div className="badge badge-primary hero-badge">
          <Sparkles size={14} /> Powered by JSJ AI Scraper Engine
        </div>

        <h1 className="hero-title">
          The Professional{" "}
          <span className="gradient-text">Influencer Analytics</span> Platform
        </h1>

        <p className="hero-subtitle">
          Instantly discover, audit, and compare creator profiles across
          Instagram and YouTube. Analyze niches, engagement benchmarks, and
          brand safety.
        </p>

        {/* Search Bar */}
        <form
          onSubmit={handleSubmit}
          className={`search-form-wrapper glass-card ${platformDetected}`}
        >
          <div className="input-icon-container">
            {platformDetected === "instagram" && (
              <Instagram size={22} className="detected-icon icon-instagram" />
            )}
            {platformDetected === "youtube" && (
              <Youtube size={22} className="detected-icon icon-youtube" />
            )}
            {!platformDetected && (
              <Search size={22} className="detected-icon default-icon" />
            )}
          </div>

          <input
            type="text"
            className="search-input-field"
            placeholder="Enter @username, Instagram URL, YouTube handle, or channel URL..."
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
          />

          <button type="submit" className="search-submit-btn btn btn-primary">
            Analyze <ArrowRight size={16} />
          </button>
        </form>

        {/* Recommendations */}
        <div className="quick-suggestions">
          <span className="suggest-title">Try searching:</span>
          <div className="suggest-tags">
            <button
              className="suggest-tag-btn"
              onClick={() => handleQuickSearch("mkbhd", "youtube")}
            >
              <Youtube size={12} className="icon-youtube" /> Marques Brownlee
            </button>
            <button
              className="suggest-tag-btn"
              onClick={() => handleQuickSearch("cristiano", "instagram")}
            >
              <Instagram size={12} className="icon-instagram" /> Cristiano
              Ronaldo
            </button>
            <button
              className="suggest-tag-btn"
              onClick={() => handleQuickSearch("fashion_forward", "instagram")}
            >
              <Instagram size={12} className="icon-instagram" /> Aria Montano
            </button>
          </div>
        </div>
      </div>

      {/* History and Popular Preloads Section */}
      <div className="dashboard-grid-home">
        {/* Search History */}
        <div className="home-card glass-card">
          <div className="home-card-header">
            <div className="title-with-icon">
              <History size={18} className="text-glow" />
              <h3>Search History</h3>
            </div>
            {searchHistory.length > 0 && (
              <button className="clear-history-btn" onClick={clearHistory}>
                Clear
              </button>
            )}
          </div>

          <div className="history-list">
            {searchHistory.length === 0 ? (
              <div className="empty-history">
                <p>No recent searches. Try analyzing a creator above.</p>
              </div>
            ) : (
              searchHistory.map((item, idx) => (
                <div
                  key={idx}
                  className="history-item"
                  onClick={() => performSearch(item.handle)}
                >
                  <img
                    src={item.avatar}
                    alt={item.displayName}
                    className="history-avatar"
                  />
                  <div className="history-info">
                    <span className="history-name">{item.displayName}</span>
                    <span className="history-handle">
                      {item.platform === "instagram" ? (
                        <Instagram
                          size={12}
                          className="icon-instagram inline-icon"
                        />
                      ) : (
                        <Youtube
                          size={12}
                          className="icon-youtube inline-icon"
                        />
                      )}
                      @{item.handle}
                    </span>
                  </div>
                  <div className="history-stat">
                    <span className="stat-label">Followers</span>
                    <span className="stat-value">
                      {formatFollowers(item.followers)}
                    </span>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Feature Highlights */}
        <div className="home-card glass-card features-card">
          <h3 className="features-title">Enterprise Analytics Features</h3>

          <div className="features-list">
            <div className="feature-block">
              <div className="feature-marker primary">01</div>
              <div className="feature-desc">
                <h4>Automated Platform Detection</h4>
                <p>
                  Paste any profile username or URL; our engine parses handles
                  and scrapes details on-the-fly.
                </p>
              </div>
            </div>

            <div className="feature-block">
              <div className="feature-marker secondary">02</div>
              <div className="feature-desc">
                <h4>AI Insights & Brand Safety</h4>
                <p>
                  Access full SWOT audits, future subscriber growth modeling,
                  and brand suitability scores.
                </p>
              </div>
            </div>

            <div className="feature-block">
              <div className="feature-marker accent">03</div>
              <div className="feature-desc">
                <h4>Side-by-Side Comparison</h4>
                <p>
                  Compare engagement benchmarks, consistency, and post indexes
                  across multiple profiles.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .home-search-container {
          position: relative;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 4rem;
          padding-top: 3rem;
          width: 100%;
        }

        .radial-glow-1 {
          position: absolute;
          top: -100px;
          left: 5%;
          width: 500px;
          height: 500px;
          background: radial-gradient(circle, rgba(99, 102, 241, 0.08) 0%, transparent 70%);
          pointer-events: none;
          z-index: -1;
        }

        .radial-glow-2 {
          position: absolute;
          top: 100px;
          right: 5%;
          width: 500px;
          height: 500px;
          background: radial-gradient(circle, rgba(236, 72, 153, 0.06) 0%, transparent 70%);
          pointer-events: none;
          z-index: -1;
        }

        .hero-section {
          text-align: center;
          max-width: 800px;
          display: flex;
          flex-direction: column;
          align-items: center;
        }

        .hero-badge {
          margin-bottom: 1.5rem;
          padding: 0.35rem 1rem;
        }

        .hero-title {
          font-size: 3.25rem;
          line-height: 1.15;
          margin-bottom: 1.5rem;
          font-weight: 800;
          letter-spacing: -0.03em;
        }

        .hero-subtitle {
          font-size: 1.15rem;
          color: var(--text-secondary);
          margin-bottom: 2.5rem;
          line-height: 1.6;
          max-width: 650px;
        }

        /* Search Form */
        .search-form-wrapper {
          display: flex;
          align-items: center;
          width: 100%;
          max-width: 720px;
          padding: 0.5rem;
          border-radius: var(--radius-md);
          margin-bottom: 1.5rem;
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        }

        .search-form-wrapper.instagram {
          border-color: rgba(225, 48, 108, 0.4);
          box-shadow: 0 0 20px 2px rgba(225, 48, 108, 0.15);
        }

        .search-form-wrapper.youtube {
          border-color: rgba(255, 0, 0, 0.4);
          box-shadow: 0 0 20px 2px rgba(255, 0, 0, 0.15);
        }

        .input-icon-container {
          padding: 0 0.75rem 0 1rem;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .detected-icon {
          transition: all 0.2s ease;
        }

        .default-icon {
          color: var(--text-muted);
        }

        .search-input-field {
          flex-grow: 1;
          background: transparent;
          border: none;
          color: var(--text-primary);
          padding: 0.75rem 0;
          font-size: 1rem;
          font-family: var(--font-sans);
          outline: none;
        }

        .search-input-field::placeholder {
          color: var(--text-muted);
        }

        .search-submit-btn {
          border-radius: var(--radius-sm);
          padding: 0.75rem 1.75rem;
        }

        /* Suggestions */
        .quick-suggestions {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          font-size: 0.85rem;
        }

        .suggest-title {
          color: var(--text-muted);
        }

        .suggest-tags {
          display: flex;
          gap: 0.5rem;
          flex-wrap: wrap;
        }

        .suggest-tag-btn {
          background: rgba(255, 255, 255, 0.03);
          border: 1px solid var(--card-border);
          color: var(--text-secondary);
          border-radius: var(--radius-sm);
          padding: 0.35rem 0.75rem;
          display: flex;
          align-items: center;
          gap: 0.35rem;
          font-family: var(--font-sans);
          font-size: 0.8rem;
          cursor: pointer;
          transition: all 0.2s ease;
        }

        .suggest-tag-btn:hover {
          background: rgba(255, 255, 255, 0.08);
          color: var(--text-primary);
          border-color: var(--text-muted);
        }

        /* Grid */
        .dashboard-grid-home {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 2rem;
          width: 100%;
          max-width: 1100px;
        }

        .home-card {
          padding: 1.5rem;
          display: flex;
          flex-direction: column;
          gap: 1.25rem;
        }

        .home-card-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          border-bottom: 1px solid var(--card-border);
          padding-bottom: 0.75rem;
        }

        .title-with-icon {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          color: var(--primary);
        }

        .title-with-icon h3 {
          color: var(--text-primary);
          font-size: 1.1rem;
        }

        .clear-history-btn {
          background: transparent;
          border: none;
          color: var(--text-muted);
          font-size: 0.8rem;
          font-weight: 600;
          cursor: pointer;
          transition: color 0.2s ease;
        }

        .clear-history-btn:hover {
          color: var(--accent);
        }

        .history-list {
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
          max-height: 250px;
          overflow-y: auto;
          padding-right: 0.25rem;
        }

        .empty-history {
          text-align: center;
          padding: 2.5rem 0;
          color: var(--text-muted);
          font-size: 0.85rem;
        }

        .history-item {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          padding: 0.65rem 0.75rem;
          border-radius: var(--radius-sm);
          background: rgba(255, 255, 255, 0.02);
          cursor: pointer;
          transition: all 0.2s ease;
          border: 1px solid transparent;
        }

        .history-item:hover {
          background: rgba(99, 102, 241, 0.04);
          border-color: rgba(99, 102, 241, 0.1);
          transform: translateX(4px);
        }

        .history-avatar {
          width: 36px;
          height: 36px;
          border-radius: 50%;
          object-fit: cover;
        }

        .history-info {
          display: flex;
          flex-direction: column;
          flex-grow: 1;
        }

        .history-name {
          font-size: 0.88rem;
          font-weight: 700;
        }

        .history-handle {
          font-size: 0.75rem;
          color: var(--text-muted);
          display: flex;
          align-items: center;
          gap: 0.25rem;
        }

        .inline-icon {
          display: inline-block;
        }

        .history-stat {
          text-align: right;
          display: flex;
          flex-direction: column;
        }

        .stat-label {
          font-size: 0.65rem;
          color: var(--text-muted);
          text-transform: uppercase;
        }

        .stat-value {
          font-size: 0.85rem;
          font-weight: 700;
          color: var(--primary);
        }

        /* Features Card */
        .features-card {
          background: radial-gradient(circle at 100% 0%, rgba(168, 85, 247, 0.05) 0%, transparent 60%);
        }

        .features-title {
          font-size: 1.1rem;
          border-bottom: 1px solid var(--card-border);
          padding-bottom: 0.75rem;
        }

        .features-list {
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }

        .feature-block {
          display: flex;
          gap: 1rem;
          align-items: flex-start;
        }

        .feature-marker {
          width: 32px;
          height: 32px;
          border-radius: 6px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-family: var(--font-display);
          font-weight: 800;
          font-size: 0.85rem;
          border: 1px solid rgba(255, 255, 255, 0.06);
        }

        .feature-marker.primary {
          background: rgba(99, 102, 241, 0.12);
          color: #818cf8;
          border-color: rgba(99, 102, 241, 0.2);
        }

        .feature-marker.secondary {
          background: rgba(168, 85, 247, 0.12);
          color: #c084fc;
          border-color: rgba(168, 85, 247, 0.2);
        }

        .feature-marker.accent {
          background: rgba(244, 63, 94, 0.12);
          color: #fb7185;
          border-color: rgba(244, 63, 94, 0.2);
        }

        .feature-desc h4 {
          font-size: 0.9rem;
          font-weight: 700;
          margin-bottom: 0.15rem;
        }

        .feature-desc p {
          font-size: 0.78rem;
          color: var(--text-secondary);
          line-height: 1.4;
        }

        @media (max-width: 768px) {
          .hero-title {
            font-size: 2.25rem;
          }
          .dashboard-grid-home {
            grid-template-columns: 1fr;
          }
          .search-form-wrapper {
            flex-direction: column;
            gap: 0.5rem;
            padding: 0.75rem;
          }
          .input-icon-container {
            display: none;
          }
          .search-input-field {
            width: 100%;
            text-align: center;
            padding: 0.5rem 0;
          }
          .search-submit-btn {
            width: 100%;
          }
        }
      `}</style>
    </div>
  );
}
