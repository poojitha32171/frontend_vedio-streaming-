import React from 'react';
import './VideoThumbnails.css';

const VideoThumbnails = ({ videos, onVideoSelect, currentVideo, showWatchlistButton = false, onToggleWatchlist, isInWatchlist }) => {
  const handleImageError = (e) => {
    // Fallback to a default image if the main image fails to load
    e.target.src = `https://via.placeholder.com/300x200/2E7D32/ffffff?text=${encodeURIComponent(e.target.alt || 'Video')}`;
  };

  return (
    <div className="thumbnails-grid">
      {videos.map((video) => (
        <div
          key={video.id}
          className={`thumbnail-card ${currentVideo && currentVideo.id === video.id ? 'active' : ''}`}
          onClick={() => onVideoSelect(video)}
        >
          <div className="thumbnail-image">
            <img 
              src={video.thumbnail} 
              alt={video.title}
              onError={handleImageError}
              loading="lazy"
            />
            <div className="play-overlay">
              <i className="fas fa-play"></i>
            </div>
            <div className="duration-badge">
              {video.duration}
            </div>
            {video.ageRating && (
              <div className="age-rating-badge">
                {video.ageRating}
              </div>
            )}
            {showWatchlistButton && (
              <button 
                className={`watchlist-toggle ${isInWatchlist(video) ? 'active' : ''}`}
                onClick={(e) => {
                  e.stopPropagation();
                  onToggleWatchlist(video);
                }}
              >
                <i className={`fas ${isInWatchlist(video) ? 'fa-bookmark' : 'fa-bookmark-o'}`}></i>
              </button>
            )}
          </div>
          <div className="thumbnail-info">
            <h4 className="thumbnail-title">{video.title}</h4>
            <p className="thumbnail-description">{video.description}</p>
            <div className="thumbnail-meta">
              <span className="category">{video.category}</span>
              {video.rating && (
                <div className="rating">
                  <i className="fas fa-star"></i>
                  <span>{video.rating}</span>
                </div>
              )}
            </div>
            {video.year && (
              <div className="video-year">{video.year}</div>
            )}
          </div>
        </div>
      ))}
    </div>
  );
};

export default VideoThumbnails;
