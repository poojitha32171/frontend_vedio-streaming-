import React, { useState, useEffect } from 'react';
import './Dashboard.css';

const Dashboard = ({ user, onLogout, onNavigateToStreaming }) => {
  const [stats, setStats] = useState({
    totalWatchTime: '24h 15m',
    videosWatched: 47,
    watchlistItems: 12,
    favoriteGenres: ['Action', 'Comedy', 'Documentary']
  });

  const [recentActivity, setRecentActivity] = useState([
    { id: 1, title: 'Amazing Nature Documentary', time: '2 hours ago', progress: 85 },
    { id: 2, title: 'Action Movie Trailer', time: '1 day ago', progress: 100 },
    { id: 3, title: 'Comedy Special', time: '2 days ago', progress: 60 },
    { id: 4, title: 'Educational Series', time: '3 days ago', progress: 100 }
  ]);

  const [trendingContent, setTrendingContent] = useState([
    { id: 1, title: 'Epic Space Adventure', category: 'Sci-Fi', rating: 4.8, thumbnail: 'https://images.unsplash.com/photo-1446776877081-d282a0f896e2?w=200&h=120&fit=crop' },
    { id: 2, title: 'Mystery Thriller', category: 'Movies', rating: 4.6, thumbnail: 'https://images.unsplash.com/photo-1489599808427-0b0b0b0b0b0b?w=200&h=120&fit=crop' },
    { id: 3, title: 'Romantic Comedy', category: 'TV Shows', rating: 4.4, thumbnail: 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=200&h=120&fit=crop' }
  ]);

  const quickActions = [
    { icon: 'fas fa-play', title: 'Continue Watching', subtitle: 'Resume where you left off', action: () => onNavigateToStreaming() },
    { icon: 'fas fa-bookmark', title: 'My Watchlist', subtitle: `${stats.watchlistItems} items saved`, action: () => onNavigateToStreaming() },
    { icon: 'fas fa-search', title: 'Discover', subtitle: 'Find new content', action: () => onNavigateToStreaming() },
    { icon: 'fas fa-cog', title: 'Settings', subtitle: 'Manage preferences', action: () => {} }
  ];

  return (
    <div className="dashboard">
      {/* Header */}
      <header className="dashboard-header">
        <div className="header-left">
          <div className="logo">
            <i className="fas fa-play-circle"></i>
            <h1>StreamHub</h1>
          </div>
        </div>
        
        <div className="header-right">
          <div className="user-info">
            <img src={user.avatar} alt="User" className="user-avatar" />
            <div className="user-details">
              <span className="user-name">{user.name}</span>
              <span className="user-email">{user.email}</span>
            </div>
          </div>
          <button className="logout-btn" onClick={onLogout}>
            <i className="fas fa-sign-out-alt"></i>
          </button>
        </div>
      </header>

      {/* Main Dashboard Content */}
      <main className="dashboard-main">
        {/* Welcome Section */}
        <section className="welcome-section">
          <div className="welcome-content">
            <h2>Welcome back, {user.name.split(' ')[0]}!</h2>
            <p>Ready to discover your next favorite show?</p>
          </div>
          <div className="quick-stats">
            <div className="stat-card">
              <div className="stat-icon">
                <i className="fas fa-clock"></i>
              </div>
              <div className="stat-info">
                <span className="stat-value">{stats.totalWatchTime}</span>
                <span className="stat-label">Total Watch Time</span>
              </div>
            </div>
            <div className="stat-card">
              <div className="stat-icon">
                <i className="fas fa-video"></i>
              </div>
              <div className="stat-info">
                <span className="stat-value">{stats.videosWatched}</span>
                <span className="stat-label">Videos Watched</span>
              </div>
            </div>
            <div className="stat-card">
              <div className="stat-icon">
                <i className="fas fa-bookmark"></i>
              </div>
              <div className="stat-info">
                <span className="stat-value">{stats.watchlistItems}</span>
                <span className="stat-label">Watchlist Items</span>
              </div>
            </div>
          </div>
        </section>

        {/* Quick Actions */}
        <section className="quick-actions-section">
          <h3>Quick Actions</h3>
          <div className="quick-actions-grid">
            {quickActions.map((action, index) => (
              <div key={index} className="quick-action-card" onClick={action.action}>
                <div className="action-icon">
                  <i className={action.icon}></i>
                </div>
                <div className="action-content">
                  <h4>{action.title}</h4>
                  <p>{action.subtitle}</p>
                </div>
                <div className="action-arrow">
                  <i className="fas fa-chevron-right"></i>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Content Sections */}
        <div className="dashboard-grid">
          {/* Recent Activity */}
          <section className="recent-activity-section">
            <div className="section-header">
              <h3>Recent Activity</h3>
              <button className="view-all-btn">View All</button>
            </div>
            <div className="activity-list">
              {recentActivity.map((activity) => (
                <div key={activity.id} className="activity-item">
                  <div className="activity-thumbnail">
                    <div className="progress-bar">
                      <div 
                        className="progress-fill" 
                        style={{ width: `${activity.progress}%` }}
                      ></div>
                    </div>
                  </div>
                  <div className="activity-info">
                    <h4>{activity.title}</h4>
                    <p>{activity.time}</p>
                    <span className="progress-text">{activity.progress}% watched</span>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Trending Content */}
          <section className="trending-section">
            <div className="section-header">
              <h3>Trending Now</h3>
              <button className="view-all-btn">Explore</button>
            </div>
            <div className="trending-list">
              {trendingContent.map((content) => (
                <div key={content.id} className="trending-item">
                  <img src={content.thumbnail} alt={content.title} />
                  <div className="trending-info">
                    <h4>{content.title}</h4>
                    <p>{content.category}</p>
                    <div className="trending-rating">
                      <i className="fas fa-star"></i>
                      <span>{content.rating}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* Favorite Genres */}
        <section className="favorite-genres-section">
          <h3>Your Favorite Genres</h3>
          <div className="genres-grid">
            {stats.favoriteGenres.map((genre, index) => (
              <div key={index} className="genre-card">
                <div className="genre-icon">
                  <i className={`fas fa-${genre === 'Action' ? 'fire' : genre === 'Comedy' ? 'smile' : 'book'}`}></i>
                </div>
                <span className="genre-name">{genre}</span>
              </div>
            ))}
          </div>
        </section>

        {/* Call to Action */}
        <section className="cta-section">
          <div className="cta-content">
            <h3>Ready to start streaming?</h3>
            <p>Explore thousands of movies, TV shows, and documentaries</p>
            <button className="cta-button" onClick={onNavigateToStreaming}>
              <i className="fas fa-play"></i>
              Start Watching
            </button>
          </div>
        </section>
      </main>
    </div>
  );
};

export default Dashboard;

