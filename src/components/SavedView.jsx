import React, { useContext, useState } from 'react';
import { AppContext } from '../context/AppContext';
import { generateInfluencer } from '../data/mockGenerator';
import { POPULAR_INFLUENCERS } from '../data/sampleData';
import { FolderHeart, Trash2, User, ChevronRight, Folder, FolderPlus, ArrowRight } from 'lucide-react';

export default function SavedView() {
  const { 
    collections, 
    createFolder, 
    deleteFolder, 
    removeFromCollection, 
    performSearch 
  } = useContext(AppContext);

  const [activeFolder, setActiveFolder] = useState(null);
  const [newFolderName, setNewFolderName] = useState('');

  const handleCreateFolder = (e) => {
    e.preventDefault();
    if (newFolderName.trim()) {
      createFolder(newFolderName.trim());
      setNewFolderName('');
    }
  };

  // Helper to fetch details of handles in active folder
  const getSavedCreators = () => {
    if (!activeFolder || !collections[activeFolder]) return [];
    const handles = collections[activeFolder];
    
    return handles.map(handle => {
      // Check if popular preload first
      const preloaded = POPULAR_INFLUENCERS.find(c => c.handle.toLowerCase() === handle.toLowerCase());
      if (preloaded) return preloaded;
      // Generate dynamically otherwise
      try {
        return generateInfluencer(handle);
      } catch (e) {
        return { handle, displayName: handle, platform: 'instagram', avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=80&h=80&fit=crop&q=80', followers: 0 };
      }
    });
  };

  const savedCreators = getSavedCreators();

  const formatFollowers = (count) => {
    if (count >= 1000000) return `${(count / 1000000).toFixed(1)}M`;
    if (count >= 1000) return `${(count / 1000).toFixed(0)}K`;
    return count;
  };

  return (
    <div className="saved-collections-container anim-fade-in">
      <div className="saved-header">
        <h1 className="page-title">Saved Creator Collections</h1>
        <p className="page-subtitle">Organize and bookmark profiles into custom folders for talent recruitment or campaign tracking.</p>
      </div>

      <div className="saved-layout grid-cols-12">
        {/* Left Side: Folder Manager List */}
        <div className="col-span-4 folders-list-card glass-card">
          <div className="folder-list-title">
            <FolderHeart size={18} className="text-glow" />
            <h3>Folder Directory</h3>
          </div>

          <form onSubmit={handleCreateFolder} className="add-folder-form">
            <input
              type="text"
              placeholder="Create new folder..."
              value={newFolderName}
              onChange={(e) => setNewFolderName(e.target.value)}
              className="input-base"
            />
            <button type="submit" className="btn btn-primary">
              <FolderPlus size={16} />
            </button>
          </form>

          <div className="folders-grid">
            {Object.keys(collections).length === 0 ? (
              <p className="empty-folders-text">No folders created yet.</p>
            ) : (
              Object.keys(collections).map(name => {
                const count = collections[name].length;
                const isActive = activeFolder === name;
                return (
                  <div 
                    key={name} 
                    className={`folder-row-item ${isActive ? 'active' : ''}`}
                    onClick={() => setActiveFolder(name)}
                  >
                    <Folder size={16} className="icon-folder" />
                    <div className="folder-info">
                      <span className="folder-name-label">{name}</span>
                      <span className="folder-count-label">{count} Creator{count === 1 ? '' : 's'}</span>
                    </div>
                    
                    <button 
                      className="delete-folder-btn"
                      onClick={(e) => {
                        e.stopPropagation();
                        if (confirm(`Are you sure you want to delete folder "${name}"?`)) {
                          deleteFolder(name);
                          if (isActive) setActiveFolder(null);
                        }
                      }}
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                );
              })
            )}
          </div>
        </div>

        {/* Right Side: Saved Creators in Selected Folder */}
        <div className="col-span-8 folder-contents-pane">
          {!activeFolder ? (
            <div className="select-folder-prompt glass-card">
              <Folder size={48} className="icon-muted" />
              <h3>No Folder Selected</h3>
              <p>Select a collection directory from the sidebar to inspect saved creators.</p>
            </div>
          ) : (
            <div className="folder-inspect-card glass-card">
              <div className="inspect-header">
                <div className="inspect-title">
                  <Folder size={20} className="icon-folder" />
                  <h3>{activeFolder}</h3>
                  <span className="badge badge-primary">{savedCreators.length} Total</span>
                </div>
              </div>

              <div className="inspect-list">
                {savedCreators.length === 0 ? (
                  <div className="empty-folder-contents">
                    <p>This folder is currently empty. Go to Discovery or search a creator to add them.</p>
                  </div>
                ) : (
                  savedCreators.map(creator => (
                    <div key={creator.handle} className="saved-creator-row">
                      <img src={creator.avatar} alt={creator.displayName} className="saved-avatar" />
                      
                      <div className="saved-details">
                        <h4>{creator.displayName}</h4>
                        <span className="saved-handle">@{creator.handle}</span>
                      </div>

                      <div className="saved-metrics-summary">
                        <div className="m-block">
                          <span className="m-lbl">Followers</span>
                          <span className="m-val">{formatFollowers(creator.followers)}</span>
                        </div>
                        <div className="m-block">
                          <span className="m-lbl">Engagement</span>
                          <span className="m-val text-glow">{creator.engagementRate}%</span>
                        </div>
                      </div>

                      <div className="row-actions">
                        <button 
                          className="btn btn-secondary analyze-row-btn"
                          onClick={() => performSearch(creator.handle)}
                        >
                          Analyze <ArrowRight size={12} />
                        </button>
                        
                        <button 
                          className="remove-row-btn"
                          onClick={() => removeFromCollection(activeFolder, creator.handle)}
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}
        </div>
      </div>

      <style>{`
        .saved-collections-container {
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
          width: 100%;
        }

        /* Folders list panel */
        .folders-list-card {
          padding: 1.5rem;
          display: flex;
          flex-direction: column;
          gap: 1.25rem;
          height: fit-content;
        }

        .folder-list-title {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          color: var(--primary);
          border-bottom: 1px solid var(--card-border);
          padding-bottom: 0.75rem;
        }

        .folder-list-title h3 {
          color: var(--text-primary);
          font-size: 1rem;
        }

        .add-folder-form {
          display: flex;
          gap: 0.5rem;
        }

        .add-folder-form input {
          flex-grow: 1;
          font-size: 0.85rem;
        }

        .add-folder-form button {
          padding: 0.75rem;
        }

        .folders-grid {
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
        }

        .empty-folders-text {
          font-size: 0.82rem;
          color: var(--text-muted);
          text-align: center;
          padding: 1.5rem 0;
        }

        .folder-row-item {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          padding: 0.75rem;
          border-radius: var(--radius-sm);
          background: rgba(255, 255, 255, 0.01);
          border: 1px solid var(--card-border);
          cursor: pointer;
          transition: all 0.2s ease;
        }

        .folder-row-item:hover {
          background: rgba(255, 255, 255, 0.03);
          border-color: var(--text-muted);
        }

        .folder-row-item.active {
          border-color: var(--primary);
          background: rgba(99, 102, 241, 0.05);
        }

        .icon-folder {
          color: var(--primary);
        }

        .folder-info {
          display: flex;
          flex-direction: column;
          flex-grow: 1;
        }

        .folder-name-label {
          font-size: 0.88rem;
          font-weight: 700;
        }

        .folder-count-label {
          font-size: 0.72rem;
          color: var(--text-muted);
        }

        .delete-folder-btn {
          background: transparent;
          border: none;
          color: var(--text-muted);
          cursor: pointer;
          opacity: 0;
          transition: opacity 0.2s ease, color 0.2s ease;
        }

        .folder-row-item:hover .delete-folder-btn {
          opacity: 1;
        }

        .delete-folder-btn:hover {
          color: var(--accent);
        }

        /* Folder inspection panel */
        .select-folder-prompt {
          padding: 6rem 2rem;
          text-align: center;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 1rem;
        }

        .icon-muted {
          color: var(--text-muted);
        }

        .folder-inspect-card {
          padding: 1.75rem;
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
        }

        .inspect-header {
          border-bottom: 1px solid var(--card-border);
          padding-bottom: 0.75rem;
        }

        .inspect-title {
          display: flex;
          align-items: center;
          gap: 0.5rem;
        }

        .inspect-title h3 {
          font-size: 1.15rem;
        }

        .inspect-list {
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
        }

        .empty-folder-contents {
          text-align: center;
          padding: 4rem 2rem;
          color: var(--text-muted);
          font-size: 0.85rem;
        }

        .saved-creator-row {
          display: flex;
          align-items: center;
          gap: 1rem;
          padding: 0.75rem 1rem;
          border-radius: var(--radius-sm);
          background: rgba(255, 255, 255, 0.02);
          border: 1px solid var(--card-border);
        }

        .saved-avatar {
          width: 44px;
          height: 44px;
          border-radius: 6px;
          object-fit: cover;
        }

        .saved-details {
          display: flex;
          flex-direction: column;
          flex-grow: 1;
        }

        .saved-details h4 {
          font-size: 0.95rem;
          font-weight: 700;
        }

        .saved-handle {
          font-size: 0.75rem;
          color: var(--text-muted);
        }

        .saved-metrics-summary {
          display: flex;
          gap: 1.5rem;
          margin-right: 1.5rem;
        }

        .m-block {
          display: flex;
          flex-direction: column;
          text-align: right;
        }

        .m-lbl {
          font-size: 0.62rem;
          color: var(--text-muted);
          text-transform: uppercase;
        }

        .m-val {
          font-size: 0.82rem;
          font-weight: 700;
        }

        .row-actions {
          display: flex;
          align-items: center;
          gap: 0.75rem;
        }

        .analyze-row-btn {
          padding: 0.45rem 0.75rem;
          font-size: 0.75rem;
        }

        .remove-row-btn {
          background: transparent;
          border: none;
          color: var(--text-muted);
          cursor: pointer;
          transition: color 0.2s ease;
        }

        .remove-row-btn:hover {
          color: var(--accent);
        }
      `}</style>
    </div>
  );
}
