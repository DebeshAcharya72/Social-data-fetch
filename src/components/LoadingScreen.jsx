import React, { useState, useEffect } from 'react';
import { Loader2, CheckCircle2, Circle } from 'lucide-react';

const MARKETING_TRIVIA = [
  "Did you know? Micro-influencers (10k-50k followers) typically secure up to 4x higher engagement rates than mega-celebrities.",
  "SaaS Audit Fact: Family-friendly and brand-safe accounts achieve 60% higher corporate sponsorships on average.",
  "Video Power: YouTube channels posting consistently twice a week experience 45% faster subscriber growth.",
  "Audience Insights: Best posting times are calculated by parsing historical likes against geographic audience density profiles.",
  "Scraper Log: Captions are evaluated for tone markers (Informative, Humorous, analytical) using NLP metrics.",
  "Platform Stat: Instagram Reels represent the fastest-growing content sector for brand placements."
];

export default function LoadingScreen({ step, messages }) {
  const [triviaIndex, setTriviaIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setTriviaIndex(prev => (prev + 1) % MARKETING_TRIVIA.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  const progressPercentage = Math.min(((step + 1) / messages.length) * 100, 100);

  return (
    <div className="loading-screen-backdrop">
      <div className="loading-card glass-card anim-fade-in">
        
        {/* Pulsing Outer Ring */}
        <div className="spinner-glow-container">
          <div className="spinner-ring"></div>
          <Loader2 size={44} className="loading-spinner anim-spin" />
        </div>

        <h2 className="loading-main-title">Analyzing Creator Profile</h2>
        <p className="loading-subtitle">Please wait, we are compiling live social media data...</p>

        {/* Custom Progress Bar */}
        <div className="progress-bar-container">
          <div className="progress-bar-fill" style={{ width: `${progressPercentage}%` }}></div>
        </div>

        {/* Progressive Steps */}
        <div className="loading-steps-list">
          {messages.map((msg, index) => {
            const isDone = msg.status === 'done';
            const isCurrent = step === index;
            
            return (
              <div 
                key={index} 
                className={`step-item ${isDone ? 'done' : ''} ${isCurrent ? 'current' : ''}`}
              >
                <div className="step-icon">
                  {isDone ? (
                    <CheckCircle2 size={16} className="icon-success" />
                  ) : isCurrent ? (
                    <Loader2 size={16} className="icon-pulse anim-spin" />
                  ) : (
                    <Circle size={16} className="icon-pending" />
                  )}
                </div>
                <span className="step-text">{msg.text}</span>
              </div>
            );
          })}
        </div>

        {/* Trivia Footer */}
        <div className="trivia-box">
          <div className="trivia-header">PRO ANALYTICS TIP</div>
          <p className="trivia-content">{MARKETING_TRIVIA[triviaIndex]}</p>
        </div>

      </div>

      <style>{`
        .loading-screen-backdrop {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: rgba(6, 7, 10, 0.9);
          backdrop-filter: blur(12px);
          -webkit-backdrop-filter: blur(12px);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 1000;
          padding: 1.5rem;
        }

        .loading-card {
          width: 100%;
          max-width: 520px;
          padding: 2.5rem;
          display: flex;
          flex-direction: column;
          align-items: center;
          text-align: center;
          border-color: rgba(99, 102, 241, 0.2);
          box-shadow: 0 10px 40px rgba(0, 0, 0, 0.8), 0 0 30px rgba(99, 102, 241, 0.1);
        }

        /* Ring glow */
        .spinner-glow-container {
          position: relative;
          width: 80px;
          height: 80px;
          display: flex;
          align-items: center;
          justify-content: center;
          margin-bottom: 1.5rem;
        }

        .spinner-ring {
          position: absolute;
          width: 100%;
          height: 100%;
          border-radius: 50%;
          border: 2px solid var(--primary-glow);
          box-shadow: 0 0 20px rgba(99, 102, 241, 0.3);
          animation: pulseRing 2s cubic-bezier(0.4, 0, 0.6, 1) infinite;
        }

        @keyframes pulseRing {
          0%, 100% { transform: scale(1); opacity: 0.5; }
          50% { transform: scale(1.15); opacity: 0.8; }
        }

        .loading-spinner {
          color: var(--primary);
        }

        .loading-main-title {
          font-size: 1.45rem;
          font-weight: 800;
          margin-bottom: 0.25rem;
        }

        .loading-subtitle {
          font-size: 0.85rem;
          color: var(--text-secondary);
          margin-bottom: 1.75rem;
        }

        /* Progress Bar */
        .progress-bar-container {
          width: 100%;
          height: 4px;
          background: rgba(255, 255, 255, 0.05);
          border-radius: 2px;
          margin-bottom: 1.75rem;
          overflow: hidden;
        }

        .progress-bar-fill {
          height: 100%;
          background: var(--grad-primary);
          border-radius: 2px;
          transition: width 0.4s ease;
        }

        /* Step Items */
        .loading-steps-list {
          width: 100%;
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
          margin-bottom: 2rem;
          text-align: left;
        }

        .step-item {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          opacity: 0.4;
          transition: all 0.3s ease;
        }

        .step-item.current {
          opacity: 1;
        }

        .step-item.done {
          opacity: 0.85;
        }

        .step-icon {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 20px;
        }

        .icon-success {
          color: var(--accent-green);
        }

        .icon-pulse {
          color: var(--primary);
        }

        .icon-pending {
          color: var(--text-muted);
        }

        .step-text {
          font-size: 0.88rem;
          font-weight: 500;
        }

        .step-item.current .step-text {
          color: var(--primary);
          text-shadow: 0 0 10px rgba(99, 102, 241, 0.2);
        }

        /* Trivia Box */
        .trivia-box {
          width: 100%;
          background: rgba(255, 255, 255, 0.02);
          border: 1px solid var(--card-border);
          border-radius: var(--radius-sm);
          padding: 1rem;
          min-height: 100px;
          display: flex;
          flex-direction: column;
          gap: 0.35rem;
          text-align: left;
        }

        .trivia-header {
          font-size: 0.65rem;
          font-weight: 800;
          color: var(--secondary);
          letter-spacing: 0.1em;
        }

        .trivia-content {
          font-size: 0.78rem;
          color: var(--text-secondary);
          line-height: 1.4;
          transition: all 0.5s ease;
        }
      `}</style>
    </div>
  );
}
