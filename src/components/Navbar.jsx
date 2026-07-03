import React, { useContext, useState, useRef, useEffect } from "react";
import { AppContext } from "../context/AppContext";
import {
  Search,
  Compass,
  FolderHeart,
  ArrowLeftRight,
  Activity,
  Bell,
  Check,
  Trash2,
  Clock,
  Globe,
} from "lucide-react";

export default function Navbar() {
  const {
    activeRoute,
    setActiveRoute,
    notifications,
    markAllNotificationsRead,
    clearNotifications,
    compareList,
  } = useContext(AppContext);

  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);

  const unreadCount = notifications.filter((n) => !n.isRead).length;

  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <nav className="navbar-container">
      <div className="navbar-wrapper">
        {/* Logo */}
        <div className="nav-logo" onClick={() => setActiveRoute("home")}>
          <div className="logo-icon">
            <Globe size={22} className="logo-globe" />
          </div>
          <span className="logo-text">
            JSJ Card<span className="logo-subtext">SaaS</span>
          </span>
        </div>

        {/* Links */}
        <div className="nav-links">
          <button
            className={`nav-btn ${activeRoute === "home" || activeRoute === "dashboard" ? "active" : ""}`}
            onClick={() => setActiveRoute("home")}
          >
            <Search size={18} />
            <span>Search</span>
          </button>

          <button
            className={`nav-btn ${activeRoute === "discovery" ? "active" : ""}`}
            onClick={() => setActiveRoute("discovery")}
          >
            <Compass size={18} />
            <span>Discovery</span>
          </button>

          <button
            className={`nav-btn ${activeRoute === "compare" ? "active" : ""}`}
            onClick={() => setActiveRoute("compare")}
          >
            <div className="relative-compare">
              <ArrowLeftRight size={18} />
              {compareList.length > 0 && (
                <span className="compare-badge">{compareList.length}</span>
              )}
            </div>
            <span>Compare</span>
          </button>

          <button
            className={`nav-btn ${activeRoute === "saved" ? "active" : ""}`}
            onClick={() => setActiveRoute("saved")}
          >
            <FolderHeart size={18} />
            <span>Saved</span>
          </button>

          {/* <button
            className={`nav-btn ${activeRoute === "admin" ? "active" : ""}`}
            onClick={() => setActiveRoute("admin")}
          >
            <Activity size={18} />
            <span>Admin</span>
          </button> */}
        </div>

        {/* Right Action Bar */}
      </div>

      <style>{`
        .navbar-container {
          background: rgba(10, 11, 16, 0.75);
          border-bottom: 1px solid var(--card-border);
          backdrop-filter: blur(20px);
          -webkit-backdrop-filter: blur(20px);
          position: sticky;
          top: 0;
          z-index: 100;
          width: 100%;
        }

        .navbar-wrapper {
          display: flex;
          align-items: center;
          justify-content: space-between;
          max-width: 1440px;
          height: 70px;
          margin: 0 auto;
          padding: 0 1.5rem;
        }

        .nav-logo {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          cursor: pointer;
          user-select: none;
        }

        .logo-icon {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 38px;
          height: 38px;
          border-radius: var(--radius-sm);
          background: var(--grad-primary);
          box-shadow: 0 0 15px rgba(99, 102, 241, 0.4);
        }

        .logo-globe {
          color: #fff;
          animation: spin-slow 15s linear infinite;
        }

        @keyframes spin-slow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }

        .logo-text {
          font-family: var(--font-display);
          font-size: 1.35rem;
          font-weight: 800;
          letter-spacing: 0.05em;
          color: var(--text-primary);
        }

        .logo-subtext {
          color: var(--primary);
          font-size: 0.85rem;
          font-weight: 500;
          margin-left: 0.15rem;
          background: rgba(99, 102, 241, 0.15);
          padding: 0.15rem 0.4rem;
          border-radius: 4px;
          border: 1px solid rgba(99, 102, 241, 0.2);
        }

        .nav-links {
          display: flex;
          gap: 0.5rem;
        }

        .nav-btn {
          background: transparent;
          border: none;
          color: var(--text-secondary);
          display: flex;
          align-items: center;
          gap: 0.5rem;
          padding: 0.5rem 1rem;
          border-radius: var(--radius-sm);
          font-family: var(--font-display);
          font-weight: 600;
          font-size: 0.92rem;
          cursor: pointer;
          transition: all 0.2s ease;
        }

        .nav-btn:hover {
          color: var(--text-primary);
          background: rgba(255, 255, 255, 0.03);
        }

        .nav-btn.active {
          color: var(--primary);
          background: rgba(99, 102, 241, 0.08);
          border: 1px solid rgba(99, 102, 241, 0.15);
        }

        .nav-actions {
          display: flex;
          align-items: center;
          gap: 1.25rem;
        }

        .icon-action-btn {
          background: rgba(255, 255, 255, 0.03);
          border: 1px solid var(--card-border);
          color: var(--text-secondary);
          width: 40px;
          height: 40px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          position: relative;
          transition: all 0.2s ease;
        }

        .icon-action-btn:hover {
          color: var(--text-primary);
          border-color: var(--text-muted);
          background: rgba(255, 255, 255, 0.06);
        }

        .notification-dot {
          position: absolute;
          top: -2px;
          right: -2px;
          background: var(--accent);
          color: white;
          font-size: 0.65rem;
          font-weight: 700;
          border-radius: 50%;
          min-width: 18px;
          height: 18px;
          display: flex;
          align-items: center;
          justify-content: center;
          border: 2px solid var(--bg-primary);
        }

        .relative-compare {
          position: relative;
        }

        .compare-badge {
          position: absolute;
          top: -8px;
          right: -8px;
          background: var(--primary);
          color: white;
          font-size: 0.6rem;
          font-weight: 700;
          border-radius: 50%;
          width: 14px;
          height: 14px;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .user-profile {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          border-left: 1px solid var(--card-border);
          padding-left: 1.25rem;
        }

        .user-avatar {
          width: 38px;
          height: 38px;
          border-radius: 50%;
          object-fit: crop;
          border: 2px solid var(--primary);
          box-shadow: 0 0 10px rgba(99, 102, 241, 0.3);
        }

        .user-info {
          display: flex;
          flex-direction: column;
        }

        .user-name {
          font-size: 0.85rem;
          font-weight: 700;
          color: var(--text-primary);
        }

        .user-role {
          font-size: 0.72rem;
          color: var(--text-muted);
        }

        /* Notifications Dropdown */
        .notifications-dropdown-wrapper {
          position: relative;
        }

        .notifications-dropdown {
          position: absolute;
          top: 50px;
          right: 0;
          width: 360px;
          max-height: 480px;
          z-index: 100;
          display: flex;
          flex-direction: column;
          padding: 1.25rem;
          cursor: default;
        }

        .notifications-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          border-bottom: 1px solid var(--card-border);
          padding-bottom: 0.75rem;
          margin-bottom: 0.75rem;
        }

        .notifications-header h3 {
          font-size: 1.05rem;
          font-weight: 700;
        }

        .header-actions {
          display: flex;
          gap: 0.5rem;
        }

        .action-link-btn {
          background: transparent;
          border: none;
          color: var(--text-secondary);
          font-size: 0.72rem;
          cursor: pointer;
          font-weight: 600;
          display: flex;
          align-items: center;
          gap: 0.25rem;
          transition: color 0.2s ease;
        }

        .action-link-btn:hover {
          color: var(--primary);
        }

        .action-link-btn.danger:hover {
          color: var(--accent);
        }

        .notifications-list {
          overflow-y: auto;
          max-height: 340px;
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
        }

        .empty-notifications {
          text-align: center;
          padding: 2rem 0;
          color: var(--text-muted);
          font-size: 0.85rem;
        }

        .notification-item {
          padding: 0.75rem;
          border-radius: var(--radius-sm);
          background: rgba(255, 255, 255, 0.02);
          border: 1px solid transparent;
          transition: all 0.2s ease;
        }

        .notification-item.unread {
          background: rgba(99, 102, 241, 0.04);
          border-color: rgba(99, 102, 241, 0.15);
        }

        .notification-item:hover {
          background: rgba(255, 255, 255, 0.04);
        }

        .notif-body p {
          font-size: 0.82rem;
          color: var(--text-primary);
          margin-bottom: 0.25rem;
          line-height: 1.35;
        }

        .notif-time {
          display: flex;
          align-items: center;
          gap: 0.25rem;
          font-size: 0.72rem;
          color: var(--text-muted);
        }

        @media (max-width: 768px) {
          .nav-links, .user-info {
            display: none;
          }
          .user-avatar {
            width: 32px;
            height: 32px;
          }
          .user-profile {
            padding-left: 0.5rem;
            border: none;
          }
        }
      `}</style>
    </nav>
  );
}
