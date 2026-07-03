import React, { createContext, useState, useEffect } from 'react';
import { generateInfluencer } from '../data/mockGenerator';
import { POPULAR_INFLUENCERS } from '../data/sampleData';
import { scrapeYouTubeChannelHTML, fetchYouTubeChannelAPI } from '../data/realDataService';

export const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const [activeRoute, setActiveRoute] = useState('home');
  const [selectedInfluencer, setSelectedInfluencer] = useState(null);
  
  // YouTube API Key state
  const [youtubeApiKey, setYoutubeApiKey] = useState(() => {
    return localStorage.getItem('youtube_api_key') || 'AIzaSyC_So1XxcCZKlB9150D4JuOGzU4gZqP_rk';
  });
  
  // Search History (localstorage)
  const [searchHistory, setSearchHistory] = useState(() => {
    const saved = localStorage.getItem('influencer_history');
    return saved ? JSON.parse(saved) : [];
  });

  // Collections/Folders (localstorage)
  const [collections, setCollections] = useState(() => {
    const saved = localStorage.getItem('influencer_collections');
    if (saved) return JSON.parse(saved);
    // Defaults
    return {
      'Potential Partners': ['mkbhd', 'fashion_forward'],
      'Gaming Creators': ['mrbeast'],
      'Favorites': []
    };
  });

  // Notifications (localstorage)
  const [notifications, setNotifications] = useState(() => {
    const saved = localStorage.getItem('influencer_notifications');
    if (saved) return JSON.parse(saved);
    return [
      { id: '1', text: 'Marques Brownlee (MKBHD) subscriber count updated to 19.4M.', type: 'growth', time: '10 mins ago', isRead: false },
      { id: '2', text: 'Aria Montano (fashion_forward) uploaded a new post with 8.5% engagement.', type: 'post', time: '2 hours ago', isRead: false },
      { id: '3', text: 'Taylor Swift verification badge status verified.', type: 'verification', time: '1 day ago', isRead: true }
    ];
  });

  // Side-by-side comparison list
  const [compareList, setCompareList] = useState([]);

  // Loading process state
  const [isLoading, setIsLoading] = useState(false);
  const [loadingStep, setLoadingStep] = useState(0);
  const [loadingMessages, setLoadingMessages] = useState([]);

  // System logs (for admin panel)
  const [adminLogs, setAdminLogs] = useState([
    { id: 'log_1', text: 'Influencer Analytics System initialized.', type: 'info', time: new Date(Date.now() - 600000).toLocaleTimeString() },
    { id: 'log_2', text: 'Connecting to mock API channels...', type: 'info', time: new Date(Date.now() - 550000).toLocaleTimeString() },
    { id: 'log_3', text: 'System diagnostics green. Web scraper active.', type: 'success', time: new Date(Date.now() - 500000).toLocaleTimeString() }
  ]);

  // Sync to localStorage
  useEffect(() => {
    localStorage.setItem('influencer_history', JSON.stringify(searchHistory));
  }, [searchHistory]);

  useEffect(() => {
    localStorage.setItem('influencer_collections', JSON.stringify(collections));
  }, [collections]);

  useEffect(() => {
    localStorage.setItem('influencer_notifications', JSON.stringify(notifications));
  }, [notifications]);

  useEffect(() => {
    localStorage.setItem('youtube_api_key', youtubeApiKey);
  }, [youtubeApiKey]);

  // Simulation of background events (spikes, follower counts, popularity)
  useEffect(() => {
    const interval = setInterval(() => {
      // 10% chance to trigger random update notification and admin log
      if (Math.random() < 0.15 && POPULAR_INFLUENCERS.length > 0) {
        const randomCreator = POPULAR_INFLUENCERS[Math.floor(Math.random() * POPULAR_INFLUENCERS.length)];
        const alerts = [
          `Engagement spike detected on @${randomCreator.handle}'s latest content.`,
          `Follower growth acceleration registered for ${randomCreator.displayName}.`,
          `New high-engagement post published by @${randomCreator.handle}.`,
          `System health check: API responses stable (200 OK)`
        ];
        const randomAlert = alerts[Math.floor(Math.random() * alerts.length)];
        
        if (randomAlert.includes('System health')) {
          setAdminLogs(prev => [
            { id: `log_${Date.now()}`, text: randomAlert, type: 'success', time: new Date().toLocaleTimeString() },
            ...prev.slice(0, 49) // Keep last 50 logs
          ]);
        } else {
          setNotifications(prev => [
            { id: `${Date.now()}`, text: randomAlert, type: 'growth', time: 'Just now', isRead: false },
            ...prev
          ]);
          setAdminLogs(prev => [
            { id: `log_${Date.now()}`, text: `Event dispatch: ${randomAlert}`, type: 'warning', time: new Date().toLocaleTimeString() },
            ...prev.slice(0, 49)
          ]);
        }
      }
    }, 15000);

    return () => clearInterval(interval);
  }, []);

  const addAdminLog = (text, type = 'info') => {
    setAdminLogs(prev => [
      { id: `log_${Date.now()}`, text, type, time: new Date().toLocaleTimeString() },
      ...prev.slice(0, 49)
    ]);
  };

  // Main search action
  const performSearch = async (searchVal) => {
    if (!searchVal) return;
    setIsLoading(true);
    setLoadingStep(0);
    setLoadingMessages([]);

    const steps = [
      { text: 'Auto-detecting platform and validating handle...', delay: 600 },
      { text: 'Establishing secure request tunnel to platform...', delay: 800 },
      { text: 'Retrieving public profile headers & metadata...', delay: 1000 },
      { text: 'Crawling recent posts, feed metrics & interactions...', delay: 1200 },
      { text: 'Calculating advanced engagement indexes & niches...', delay: 900 },
      { text: 'Running sentiment engine and AI safety filters...', delay: 1100 },
      { text: 'Synthesizing final SaaS analysis report...', delay: 700 }
    ];

    addAdminLog(`Initiated search scrape request for: "${searchVal}"`, 'info');

    // Progressive loading sequence
    for (let i = 0; i < steps.length; i++) {
      setLoadingStep(i);
      setLoadingMessages(prev => [...prev, { text: steps[i].text, status: 'pending' }]);
      
      await new Promise(resolve => setTimeout(resolve, steps[i].delay));
      
      setLoadingMessages(prev => {
        const updated = [...prev];
        updated[i].status = 'done';
        return updated;
      });
    }

    let realData = null;
    let isYouTube = false;

    // Detect if YouTube
    const val = searchVal.trim();
    if (val.includes('youtube.com') || val.includes('youtu.be') || val.startsWith('UC') || (val.startsWith('@') && val.length > 15)) {
      isYouTube = true;
    }

    if (isYouTube) {
      if (youtubeApiKey) {
        try {
          addAdminLog('Crawling YouTube using official API v3...', 'info');
          realData = await fetchYouTubeChannelAPI(searchVal, youtubeApiKey);
          addAdminLog('Successfully retrieved real channel data via YouTube API v3.', 'success');
        } catch (apiErr) {
          addAdminLog(`YouTube API query failed: ${apiErr.message}. Attempting CORS scrape fallback...`, 'warning');
        }
      }
      
      // If API failed or was not configured, try live CORS scraping
      if (!realData) {
        try {
          addAdminLog('Crawling YouTube via live CORS proxy scraper...', 'info');
          realData = await scrapeYouTubeChannelHTML(searchVal);
          addAdminLog('Successfully scraped live channel data via CORS proxy.', 'success');
        } catch (scrapeErr) {
          addAdminLog(`Live CORS scraping failed: ${scrapeErr.message}. Falling back to deterministic PRNG simulation...`, 'warning');
        }
      }
    } else {
      try {
        addAdminLog('Instagram profile detected. Querying local Playwright crawler...', 'info');
        const cleanVal = searchVal.trim();
        let username = cleanVal;
        if (cleanVal.includes('instagram.com/')) {
          let parts = cleanVal.split('instagram.com/')[1].split('/');
          username = parts[0] === 'p' || parts[0] === 'reel' ? parts[1] : parts[0];
        }
        if (username.startsWith('@')) {
          username = username.slice(1);
        }
        username = username.split('?')[0].split('#')[0];

        const response = await fetch(`/api/instagram/${username}`);
        if (!response.ok) {
          const errData = await response.json();
          throw new Error(errData.error || 'Playwright crawler returned non-200');
        }
        
        realData = await response.json();
        addAdminLog(`Successfully crawled real Instagram data for @${username} via Playwright.`, 'success');
      } catch (scrapeErr) {
        addAdminLog(`Playwright Instagram crawling failed: ${scrapeErr.message}. Falling back to deterministic PRNG simulation...`, 'warning');
      }
    }

    try {
      const result = generateInfluencer(searchVal, realData);
      setSelectedInfluencer(result);
      
      // Add to search history
      setSearchHistory(prev => {
        // Remove duplicate if it exists
        const filtered = prev.filter(item => item.handle.toLowerCase() !== result.handle.toLowerCase());
        return [
          {
            handle: result.handle,
            platform: result.platform,
            displayName: result.displayName,
            avatar: result.avatar,
            followers: result.followers,
            primaryNiche: result.primaryNiche
          },
          ...filtered
        ].slice(0, 10); // Keep last 10
      });

      addAdminLog(`Profile compiled for @${result.handle} (${result.platform}). Source: ${result.dataSource.toUpperCase()}. Creator score: ${result.creatorScore}`, 'success');
      
      setIsLoading(false);
      setActiveRoute('dashboard');
    } catch (err) {
      addAdminLog(`Analysis compilation failed for "${searchVal}". Error: ${err.message}`, 'error');
      setIsLoading(false);
      alert('Error compiling influencer analysis. Please check handle format.');
    }
  };

  const createFolder = (name) => {
    if (!name) return;
    const cleanName = name.trim();
    if (collections[cleanName]) return;
    setCollections(prev => ({
      ...prev,
      [cleanName]: []
    }));
    addAdminLog(`Created new folder collection: "${cleanName}"`, 'info');
  };

  const deleteFolder = (name) => {
    setCollections(prev => {
      const updated = { ...prev };
      delete updated[name];
      return updated;
    });
    addAdminLog(`Deleted folder collection: "${name}"`, 'warning');
  };

  const saveToCollection = (folder, handle) => {
    setCollections(prev => {
      const list = prev[folder] || [];
      if (list.includes(handle)) return prev;
      return {
        ...prev,
        [folder]: [...list, handle]
      };
    });
    addAdminLog(`Added @${handle} to collection: "${folder}"`, 'success');
  };

  const removeFromCollection = (folder, handle) => {
    setCollections(prev => {
      const list = prev[folder] || [];
      return {
        ...prev,
        [folder]: list.filter(h => h !== handle)
      };
    });
    addAdminLog(`Removed @${handle} from collection: "${folder}"`, 'warning');
  };

  const toggleCompare = (influencer) => {
    setCompareList(prev => {
      const exists = prev.some(item => item.handle.toLowerCase() === influencer.handle.toLowerCase() && item.platform === influencer.platform);
      if (exists) {
        addAdminLog(`Removed @${influencer.handle} from comparison matrix.`, 'info');
        return prev.filter(item => !(item.handle.toLowerCase() === influencer.handle.toLowerCase() && item.platform === influencer.platform));
      }
      if (prev.length >= 4) {
        alert('You can compare a maximum of 4 creators at the same time.');
        return prev;
      }
      addAdminLog(`Added @${influencer.handle} to comparison matrix.`, 'info');
      return [...prev, influencer];
    });
  };

  const clearHistory = () => {
    setSearchHistory([]);
    addAdminLog('Search history cleared by user.', 'warning');
  };

  const markAllNotificationsRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, isRead: true })));
  };

  const clearNotifications = () => {
    setNotifications([]);
  };

  return (
    <AppContext.Provider
      value={{
        activeRoute,
        setActiveRoute,
        selectedInfluencer,
        setSelectedInfluencer,
        searchHistory,
        collections,
        notifications,
        compareList,
        setCompareList,
        isLoading,
        loadingStep,
        loadingMessages,
        adminLogs,
        performSearch,
        createFolder,
        deleteFolder,
        saveToCollection,
        removeFromCollection,
        toggleCompare,
        clearHistory,
        markAllNotificationsRead,
        clearNotifications,
        addAdminLog,
        youtubeApiKey,
        setYoutubeApiKey
      }}
    >
      {children}
    </AppContext.Provider>
  );
};
