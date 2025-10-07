import React, { useRef, useEffect } from 'react';
import './VideoPlayer.css';

const VideoPlayer = ({ video }) => {
  const videoRef = useRef(null);

  useEffect(() => {
    if (video && videoRef.current) {
      videoRef.current.load();
    }
  }, [video]);

  if (!video) {
    return (
      <div className="video-container">
        <div className="video-placeholder">
          <i className="fas fa-play-circle"></i>
          <h2>Welcome to StreamHub</h2>
          <p>Select a video from the thumbnails below to start watching</p>
        </div>
      </div>
    );
  }

  return (
    <div className="video-container">
      <video
        ref={videoRef}
        controls
        poster={video.thumbnail}
        className="main-video"
      >
        <source src={video.videoUrl} type="video/mp4" />
        Your browser does not support the video tag.
      </video>
      
      <div className="video-info">
        <h2 className="video-title">{video.title}</h2>
        <p className="video-description">{video.description}</p>
        <div className="video-meta">
          <span className="video-duration">
            <i className="fas fa-clock"></i>
            {video.duration}
          </span>
          <span className="video-category">
            <i className="fas fa-tag"></i>
            {video.category}
          </span>
          {video.rating && (
            <span className="video-rating">
              <i className="fas fa-star"></i>
              {video.rating}
            </span>
          )}
          {video.ageRating && (
            <span className="video-age-rating">
              <i className="fas fa-shield-alt"></i>
              {video.ageRating}
            </span>
          )}
          {video.year && (
            <span className="video-year">
              <i className="fas fa-calendar"></i>
              {video.year}
            </span>
          )}
        </div>
      </div>
    </div>
  );
};

export default VideoPlayer;
