// API Service for StreamHub Frontend
const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

class ApiService {
  constructor() {
    this.token = localStorage.getItem('token');
  }

  setToken(token) {
    this.token = token;
    localStorage.setItem('token', token);
  }

  removeToken() {
    this.token = null;
    localStorage.removeItem('token');
  }

  getHeaders() {
    const headers = {
      'Content-Type': 'application/json',
    };
    
    if (this.token) {
      headers['Authorization'] = `Bearer ${this.token}`;
    }
    
    return headers;
  }

  async request(endpoint, options = {}) {
    const url = `${API_BASE_URL}${endpoint}`;
    const config = {
      headers: this.getHeaders(),
      ...options,
    };

    try {
      const response = await fetch(url, config);
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'API request failed');
      }

      return data;
    } catch (error) {
      console.error('API Error:', error);
      throw error;
    }
  }

  // Authentication API
  async login(email, password) {
    return this.request('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    });
  }

  async register(email, password, name) {
    return this.request('/auth/register', {
      method: 'POST',
      body: JSON.stringify({ email, password, name }),
    });
  }

  // Videos API
  async getVideos(params = {}) {
    const queryString = new URLSearchParams(params).toString();
    return this.request(`/videos${queryString ? `?${queryString}` : ''}`);
  }

  async getVideo(id) {
    return this.request(`/videos/${id}`);
  }

  async uploadVideo(videoData, thumbnailFile) {
    const formData = new FormData();
    formData.append('thumbnail', thumbnailFile);
    
    Object.keys(videoData).forEach(key => {
      formData.append(key, videoData[key]);
    });

    return this.request('/videos', {
      method: 'POST',
      headers: {}, // Remove Content-Type header for FormData
      body: formData,
    });
  }

  // User Watchlist API
  async getWatchlist() {
    return this.request('/user/watchlist');
  }

  async addToWatchlist(videoId) {
    return this.request(`/user/watchlist/${videoId}`, {
      method: 'POST',
    });
  }

  async removeFromWatchlist(videoId) {
    return this.request(`/user/watchlist/${videoId}`, {
      method: 'DELETE',
    });
  }

  // User Preferences API
  async getPreferences() {
    return this.request('/user/preferences');
  }

  async updatePreferences(preferences) {
    return this.request('/user/preferences', {
      method: 'PUT',
      body: JSON.stringify(preferences),
    });
  }

  // Watch History API
  async getWatchHistory() {
    return this.request('/user/history');
  }

  async updateWatchHistory(videoId, progress) {
    return this.request('/user/history', {
      method: 'POST',
      body: JSON.stringify({ videoId, progress }),
    });
  }

  // Analytics API
  async getPopularVideos() {
    return this.request('/analytics/popular');
  }

  async getTrendingVideos() {
    return this.request('/analytics/trending');
  }

  // Initialize sample data
  async initializeData() {
    return this.request('/init-data', {
      method: 'POST',
    });
  }
}

export default new ApiService();

