import React, { useState } from 'react';
import Login from './components/Login';
import Dashboard from './components/Dashboard';
import StreamingPlatform from './components/StreamingPlatform';
import './App.css';

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [user, setUser] = useState(null);
  const [currentView, setCurrentView] = useState('dashboard'); // 'dashboard' or 'streaming'

  const handleLogin = (userData) => {
    setUser(userData);
    setIsLoggedIn(true);
    setCurrentView('dashboard');
  };

  const handleLogout = () => {
    setUser(null);
    setIsLoggedIn(false);
    setCurrentView('dashboard');
  };

  const handleNavigateToStreaming = () => {
    setCurrentView('streaming');
  };

  const handleNavigateToDashboard = () => {
    setCurrentView('dashboard');
  };

  return (
    <div className="App">
      {!isLoggedIn ? (
        <Login onLogin={handleLogin} />
      ) : currentView === 'dashboard' ? (
        <Dashboard 
          user={user} 
          onLogout={handleLogout}
          onNavigateToStreaming={handleNavigateToStreaming}
        />
      ) : (
        <StreamingPlatform 
          user={user} 
          onLogout={handleLogout}
          onNavigateToDashboard={handleNavigateToDashboard}
        />
      )}
    </div>
  );
}

export default App;
