import React, { useContext } from 'react';
import { AppProvider, AppContext } from './context/AppContext';
import Navbar from './components/Navbar';
import HomeSearch from './components/HomeSearch';
import Dashboard from './components/Dashboard';
import Discovery from './components/Discovery';
import SavedView from './components/SavedView';
import CompareView from './components/CompareView';
import AdminPanel from './components/AdminPanel';
import LoadingScreen from './components/LoadingScreen';

function AppContent() {
  const { activeRoute, isLoading, loadingStep, loadingMessages } = useContext(AppContext);

  return (
    <div className="app-container">
      {isLoading && (
        <LoadingScreen step={loadingStep} messages={loadingMessages} />
      )}
      
      <Navbar />
      
      <main className="main-content">
        {activeRoute === 'home' && <HomeSearch />}
        {activeRoute === 'dashboard' && <Dashboard />}
        {activeRoute === 'discovery' && <Discovery />}
        {activeRoute === 'compare' && <CompareView />}
        {activeRoute === 'saved' && <SavedView />}
        {activeRoute === 'admin' && <AdminPanel />}
      </main>
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}
