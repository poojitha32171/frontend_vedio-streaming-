import React, { useState, useEffect } from 'react';
import VideoPlayer from './VideoPlayer';
import VideoThumbnails from './VideoThumbnails';
import './StreamingPlatform.css';

const StreamingPlatform = ({ user, onLogout, onNavigateToDashboard }) => {
  const [currentVideo, setCurrentVideo] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [watchlist, setWatchlist] = useState([]);
  const [userPreferences, setUserPreferences] = useState({
    favoriteGenres: [],
    parentalControl: false,
    ageRating: 'all'
  });

  const sampleVideos = [
    {
      id: 1,
      title: "Amazing Nature Documentary",
      description: "Explore the wonders of nature in this breathtaking documentary",
      thumbnail: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=300&h=200&fit=crop&crop=center",
      videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4",
      category: "documentary",
      duration: "1:23:45",
      rating: 4.5,
      ageRating: "G",
      genre: "nature",
      year: 2023
    },
    // Add your own videos here:
    // {
    //   id: 7,
    //   title: "My Custom Video",
    //   description: "Description of your video",
    //   thumbnail: "https://your-image-url.com/image.jpg",
    //   videoUrl: "https://your-video-url.com/video.mp4",
    //   category: "movies",
    //   duration: "2:00:00",
    //   rating: 4.0,
    //   ageRating: "PG-13",
    //   genre: "action",
    //   year: 2024
    // },
    {
      id: 2,
      title: "Action Movie Trailer",
      description: "High-octane action and adventure await",
      thumbnail: "https://images.unsplash.com/photo-1489599808427-0b0b0b0b0b0b?w=300&h=200&fit=crop&crop=center",
      videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4",
      category: "movies",
      duration: "2:15:30",
      rating: 4.2,
      ageRating: "PG-13",
      genre: "action",
      year: 2023
    },
    {
      id: 3,
      title: "Comedy Special",
      description: "Laugh out loud with this hilarious comedy show",
      thumbnail: "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=300&h=200&fit=crop&crop=center",
      videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4",
      category: "tv",
      duration: "1:45:20",
      rating: 4.8,
      ageRating: "PG",
      genre: "comedy",
      year: 2023
    },
    {
      id: 4,
      title: "Live Sports Event",
      description: "Watch live sports action as it happens",
      thumbnail: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=300&h=200&fit=crop&crop=center",
      videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4",
      category: "live",
      duration: "Live",
      rating: 4.3,
      ageRating: "G",
      genre: "sports",
      year: 2024
    },
    {
      id: 5,
      title: "Sci-Fi Adventure",
      description: "Journey through space and time",
      thumbnail: "https://images.unsplash.com/photo-1446776877081-d282a0f896e2?w=300&h=200&fit=crop&crop=center",
      videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4",
      category: "movies",
      duration: "2:30:15",
      rating: 4.6,
      ageRating: "PG-13",
      genre: "sci-fi",
      year: 2023
    },
    {
      id: 6,
      title: "Educational Series",
      description: "Learn something new every day",
      thumbnail: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=300&h=200&fit=crop&crop=center",
      videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4",
      category: "documentary",
      duration: "45:30",
      rating: 4.4,
      ageRating: "G",
      genre: "education",
      year: 2023
    },
    // Additional Movies
    {
      id: 7,
      title: "Romantic Drama",
      description: "A heartwarming tale of love and sacrifice",
      thumbnail: "https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=300&h=200&fit=crop&crop=center",
      videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4",
      category: "movies",
      duration: "1:58:20",
      rating: 4.7,
      ageRating: "PG-13",
      genre: "romance",
      year: 2023
    },
    {
      id: 8,
      title: "Horror Thriller",
      description: "Prepare for spine-chilling suspense and mystery",
      thumbnail: "https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=300&h=200&fit=crop&crop=center",
      videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4",
      category: "movies",
      duration: "1:42:15",
      rating: 4.1,
      ageRating: "R",
      genre: "horror",
      year: 2023
    },
    {
      id: 9,
      title: "Fantasy Adventure",
      description: "Enter a world of magic, dragons, and epic quests",
      thumbnail: "https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=300&h=200&fit=crop&crop=center",
      videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4",
      category: "movies",
      duration: "2:25:40",
      rating: 4.9,
      ageRating: "PG-13",
      genre: "fantasy",
      year: 2023
    },
    // Additional TV Shows
    {
      id: 10,
      title: "Crime Investigation Series",
      description: "Follow detectives as they solve complex cases",
      thumbnail: "https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=300&h=200&fit=crop&crop=center",
      videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4",
      category: "tv",
      duration: "45:00",
      rating: 4.6,
      ageRating: "PG-13",
      genre: "crime",
      year: 2023
    },
    {
      id: 11,
      title: "Cooking Show",
      description: "Master chefs share their culinary secrets",
      thumbnail: "https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=300&h=200&fit=crop&crop=center",
      videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4",
      category: "tv",
      duration: "30:00",
      rating: 4.8,
      ageRating: "G",
      genre: "cooking",
      year: 2023
    },
    {
      id: 12,
      title: "Reality Competition",
      description: "Contestants compete for the ultimate prize",
      thumbnail: "https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=300&h=200&fit=crop&crop=center",
      videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4",
      category: "tv",
      duration: "60:00",
      rating: 4.3,
      ageRating: "PG",
      genre: "reality",
      year: 2024
    },
    // Additional Documentaries
    {
      id: 13,
      title: "Space Exploration",
      description: "Discover the mysteries of the universe",
      thumbnail: "https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=300&h=200&fit=crop&crop=center",
      videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4",
      category: "documentary",
      duration: "1:15:30",
      rating: 4.9,
      ageRating: "G",
      genre: "science",
      year: 2023
    },
    {
      id: 14,
      title: "Wildlife Conservation",
      description: "Protecting endangered species around the world",
      thumbnail: "https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=300&h=200&fit=crop&crop=center",
      videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4",
      category: "documentary",
      duration: "1:30:45",
      rating: 4.7,
      ageRating: "G",
      genre: "wildlife",
      year: 2023
    },
    {
      id: 15,
      title: "Historical Journey",
      description: "Explore ancient civilizations and their secrets",
      thumbnail: "https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=300&h=200&fit=crop&crop=center",
      videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4",
      category: "documentary",
      duration: "1:45:20",
      rating: 4.5,
      ageRating: "G",
      genre: "history",
      year: 2023
    },
    // Additional Live Content
    {
      id: 16,
      title: "Live Music Concert",
      description: "Experience live performances from top artists",
      thumbnail: "https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=300&h=200&fit=crop&crop=center",
      videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4",
      category: "live",
      duration: "Live",
      rating: 4.8,
      ageRating: "PG-13",
      genre: "music",
      year: 2024
    },
    {
      id: 17,
      title: "Live News Coverage",
      description: "Breaking news and current events",
      thumbnail: "https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=300&h=200&fit=crop&crop=center",
      videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4",
      category: "live",
      duration: "Live",
      rating: 4.2,
      ageRating: "G",
      genre: "news",
      year: 2024
    },
    {
      id: 18,
      title: "Live Gaming Tournament",
      description: "Watch professional gamers compete",
      thumbnail: "https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=300&h=200&fit=crop&crop=center",
      videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4",
      category: "live",
      duration: "Live",
      rating: 4.6,
      ageRating: "PG-13",
      genre: "gaming",
      year: 2024
    },
    // Kids Content
    {
      id: 19,
      title: "Animated Adventure",
      description: "Fun-filled animated story for the whole family",
      thumbnail: "https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=300&h=200&fit=crop&crop=center",
      videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4",
      category: "movies",
      duration: "1:25:30",
      rating: 4.8,
      ageRating: "G",
      genre: "animation",
      year: 2023
    },
    {
      id: 20,
      title: "Educational Kids Show",
      description: "Learning made fun for young minds",
      thumbnail: "https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=300&h=200&fit=crop&crop=center",
      videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4",
      category: "tv",
      duration: "25:00",
      rating: 4.9,
      ageRating: "G",
      genre: "kids",
      year: 2023
    }
  ];

  const [videos, setVideos] = useState(sampleVideos);

  useEffect(() => {
    if (videos.length > 0 && !currentVideo) {
      setCurrentVideo(videos[0]);
    }
  }, [videos, currentVideo]);

  const handleVideoSelect = (video) => {
    setCurrentVideo(video);
  };

  const handleSearch = (query) => {
    setSearchQuery(query);
    let filtered = sampleVideos;
    
    if (query) {
      filtered = filtered.filter(video =>
      video.title.toLowerCase().includes(query.toLowerCase()) ||
        video.description.toLowerCase().includes(query.toLowerCase()) ||
        video.genre.toLowerCase().includes(query.toLowerCase())
    );
    }
    
    // Apply parental controls
    filtered = applyParentalControls(filtered);
    setVideos(filtered);
  };

  const handleCategoryChange = (category) => {
    setSelectedCategory(category);
    if (category === 'all') {
      setVideos(sampleVideos);
    } else {
      const filtered = sampleVideos.filter(video => video.category === category);
      setVideos(filtered);
    }
  };

  // Watchlist functionality
  const toggleWatchlist = (video) => {
    if (watchlist.find(item => item.id === video.id)) {
      setWatchlist(watchlist.filter(item => item.id !== video.id));
    } else {
      setWatchlist([...watchlist, video]);
    }
  };

  const isInWatchlist = (video) => {
    return watchlist.find(item => item.id === video.id) !== undefined;
  };

  // Personalized recommendations based on user preferences
  const getRecommendations = () => {
    if (userPreferences.favoriteGenres.length === 0) {
      return sampleVideos.slice(0, 3); // Default recommendations
    }
    
    return sampleVideos
      .filter(video => userPreferences.favoriteGenres.includes(video.genre))
      .sort((a, b) => b.rating - a.rating)
      .slice(0, 3);
  };

  // Parental controls filter
  const applyParentalControls = (videoList) => {
    if (!userPreferences.parentalControl) return videoList;
    
    const ageRatingOrder = { 'G': 1, 'PG': 2, 'PG-13': 3, 'R': 4 };
    const maxRating = ageRatingOrder[userPreferences.ageRating] || 4;
    
    return videoList.filter(video => 
      ageRatingOrder[video.ageRating] <= maxRating
    );
  };

  return (
    <div className="streaming-platform">
      {/* Header */}
      <header className="header">
        <div className="header-left">
          <button className="dashboard-btn" onClick={onNavigateToDashboard}>
            <i className="fas fa-home"></i>
            <span>Dashboard</span>
          </button>
          <div className="logo">
            <i className="fas fa-play-circle"></i>
            <h1>StreamHub</h1>
          </div>
        </div>
        
        <div className="header-center">
          <div className="search-bar">
            <input
              type="text"
              placeholder="Search for movies, TV shows..."
              value={searchQuery}
              onChange={(e) => handleSearch(e.target.value)}
            />
            <button className="search-btn">
              <i className="fas fa-search"></i>
            </button>
          </div>
        </div>
        
        <div className="header-right">
          <button className="watchlist-btn" onClick={() => setSelectedCategory('watchlist')}>
            <i className="fas fa-bookmark"></i>
            <span>Watchlist ({watchlist.length})</span>
          </button>
          <button className="settings-btn" onClick={() => {/* Settings modal would go here */}}>
            <i className="fas fa-cog"></i>
          </button>
          <div className="user-info">
            <img src={user.avatar} alt="User" className="user-avatar" />
            <span className="user-name">{user.name}</span>
          </div>
          <button className="logout-btn" onClick={onLogout}>
            <i className="fas fa-sign-out-alt"></i>
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="main-content">
        {/* Video Player Section */}
        <section className="video-section">
          <VideoPlayer video={currentVideo} />
        </section>

        {/* Recommendations Section */}
        {selectedCategory === 'all' && (
          <section className="recommendations-section">
            <div className="section-header">
              <h3>Recommended for You</h3>
              <p>Based on your preferences</p>
            </div>
            <VideoThumbnails 
              videos={getRecommendations()} 
              onVideoSelect={handleVideoSelect}
              currentVideo={currentVideo}
              showWatchlistButton={true}
              onToggleWatchlist={toggleWatchlist}
              isInWatchlist={isInWatchlist}
            />
          </section>
        )}

        {/* Video Thumbnails Section */}
        <section className="thumbnails-section">
          <div className="section-header">
            <h3>
              {selectedCategory === 'watchlist' ? 'My Watchlist' : 
               selectedCategory === 'all' ? 'All Content' : 
               `${selectedCategory.charAt(0).toUpperCase() + selectedCategory.slice(1)}`}
            </h3>
            <div className="category-tabs">
              <button 
                className={`tab-btn ${selectedCategory === 'all' ? 'active' : ''}`}
                onClick={() => handleCategoryChange('all')}
              >
                All
              </button>
              <button 
                className={`tab-btn ${selectedCategory === 'movies' ? 'active' : ''}`}
                onClick={() => handleCategoryChange('movies')}
              >
                Movies
              </button>
              <button 
                className={`tab-btn ${selectedCategory === 'tv' ? 'active' : ''}`}
                onClick={() => handleCategoryChange('tv')}
              >
                TV Shows
              </button>
              <button 
                className={`tab-btn ${selectedCategory === 'live' ? 'active' : ''}`}
                onClick={() => handleCategoryChange('live')}
              >
                Live
              </button>
              <button 
                className={`tab-btn ${selectedCategory === 'watchlist' ? 'active' : ''}`}
                onClick={() => setSelectedCategory('watchlist')}
              >
                Watchlist
              </button>
            </div>
          </div>
          
          <VideoThumbnails 
            videos={selectedCategory === 'watchlist' ? watchlist : videos} 
            onVideoSelect={handleVideoSelect}
            currentVideo={currentVideo}
            showWatchlistButton={true}
            onToggleWatchlist={toggleWatchlist}
            isInWatchlist={isInWatchlist}
          />
        </section>
      </main>
    </div>
  );
};

export default StreamingPlatform;
