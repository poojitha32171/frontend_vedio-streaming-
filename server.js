const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const multer = require('multer');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 5000;
const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key';

// Middleware
app.use(cors());
app.use(express.json());
app.use('/uploads', express.static('uploads'));

// MongoDB Connection
mongoose.connect('mongodb://localhost:27017/streamhub', {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => console.log('MongoDB connected successfully'))
.catch(err => console.log('MongoDB connection error:', err));

// Database Schemas
const userSchema = new mongoose.Schema({
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  name: { type: String, required: true },
  avatar: { type: String, default: '' },
  preferences: {
    favoriteGenres: [String],
    parentalControl: { type: Boolean, default: false },
    ageRating: { type: String, default: 'all' }
  },
  watchlist: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Video' }],
  watchHistory: [{
    video: { type: mongoose.Schema.Types.ObjectId, ref: 'Video' },
    watchedAt: { type: Date, default: Date.now },
    progress: { type: Number, default: 0 }
  }],
  createdAt: { type: Date, default: Date.now }
});

const videoSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String, required: true },
  thumbnail: { type: String, required: true },
  videoUrl: { type: String, required: true },
  category: { type: String, required: true },
  duration: { type: String, required: true },
  rating: { type: Number, required: true },
  ageRating: { type: String, required: true },
  genre: { type: String, required: true },
  year: { type: Number, required: true },
  views: { type: Number, default: 0 },
  likes: { type: Number, default: 0 },
  uploadDate: { type: Date, default: Date.now },
  isActive: { type: Boolean, default: true }
});

const User = mongoose.model('User', userSchema);
const Video = mongoose.model('Video', videoSchema);

// Authentication Middleware
const authenticateToken = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) {
    return res.status(401).json({ message: 'Access token required' });
  }

  jwt.verify(token, JWT_SECRET, (err, user) => {
    if (err) {
      return res.status(403).json({ message: 'Invalid or expired token' });
    }
    req.user = user;
    next();
  });
};

// File Upload Configuration
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'uploads/');
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + '-' + file.originalname);
  }
});

const upload = multer({ storage: storage });

// API Routes

// User Authentication Routes
app.post('/api/auth/register', async (req, res) => {
  try {
    const { email, password, name } = req.body;
    
    // Check if user already exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: 'User already exists' });
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create user
    const user = new User({
      email,
      password: hashedPassword,
      name
    });

    await user.save();

    // Generate JWT token
    const token = jwt.sign({ userId: user._id, email: user.email }, JWT_SECRET);

    res.status(201).json({
      message: 'User created successfully',
      token,
      user: {
        id: user._id,
        email: user.email,
        name: user.name,
        avatar: user.avatar
      }
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

app.post('/api/auth/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    // Find user
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({ message: 'Invalid credentials' });
    }

    // Check password
    const isValidPassword = await bcrypt.compare(password, user.password);
    if (!isValidPassword) {
      return res.status(400).json({ message: 'Invalid credentials' });
    }

    // Generate JWT token
    const token = jwt.sign({ userId: user._id, email: user.email }, JWT_SECRET);

    res.json({
      message: 'Login successful',
      token,
      user: {
        id: user._id,
        email: user.email,
        name: user.name,
        avatar: user.avatar
      }
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Video Routes
app.get('/api/videos', async (req, res) => {
  try {
    const { category, search, limit = 20, page = 1 } = req.query;
    let query = { isActive: true };

    // Filter by category
    if (category && category !== 'all') {
      query.category = category;
    }

    // Search functionality
    if (search) {
      query.$or = [
        { title: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } },
        { genre: { $regex: search, $options: 'i' } }
      ];
    }

    const videos = await Video.find(query)
      .sort({ uploadDate: -1 })
      .limit(limit * 1)
      .skip((page - 1) * limit);

    const total = await Video.countDocuments(query);

    res.json({
      videos,
      totalPages: Math.ceil(total / limit),
      currentPage: page,
      total
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

app.get('/api/videos/:id', async (req, res) => {
  try {
    const video = await Video.findById(req.params.id);
    if (!video) {
      return res.status(404).json({ message: 'Video not found' });
    }

    // Increment view count
    video.views += 1;
    await video.save();

    res.json(video);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

app.post('/api/videos', authenticateToken, upload.single('thumbnail'), async (req, res) => {
  try {
    const videoData = req.body;
    
    if (req.file) {
      videoData.thumbnail = `/uploads/${req.file.filename}`;
    }

    const video = new Video(videoData);
    await video.save();

    res.status(201).json({ message: 'Video uploaded successfully', video });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// User Watchlist Routes
app.get('/api/user/watchlist', authenticateToken, async (req, res) => {
  try {
    const user = await User.findById(req.user.userId).populate('watchlist');
    res.json(user.watchlist);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

app.post('/api/user/watchlist/:videoId', authenticateToken, async (req, res) => {
  try {
    const user = await User.findById(req.user.userId);
    const videoId = req.params.videoId;

    if (!user.watchlist.includes(videoId)) {
      user.watchlist.push(videoId);
      await user.save();
    }

    res.json({ message: 'Added to watchlist' });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

app.delete('/api/user/watchlist/:videoId', authenticateToken, async (req, res) => {
  try {
    const user = await User.findById(req.user.userId);
    user.watchlist = user.watchlist.filter(id => id.toString() !== req.params.videoId);
    await user.save();

    res.json({ message: 'Removed from watchlist' });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// User Preferences Routes
app.get('/api/user/preferences', authenticateToken, async (req, res) => {
  try {
    const user = await User.findById(req.user.userId);
    res.json(user.preferences);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

app.put('/api/user/preferences', authenticateToken, async (req, res) => {
  try {
    const user = await User.findById(req.user.userId);
    user.preferences = { ...user.preferences, ...req.body };
    await user.save();

    res.json({ message: 'Preferences updated', preferences: user.preferences });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Watch History Routes
app.get('/api/user/history', authenticateToken, async (req, res) => {
  try {
    const user = await User.findById(req.user.userId)
      .populate('watchHistory.video')
      .sort({ 'watchHistory.watchedAt': -1 });
    
    res.json(user.watchHistory);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

app.post('/api/user/history', authenticateToken, async (req, res) => {
  try {
    const { videoId, progress } = req.body;
    const user = await User.findById(req.user.userId);

    // Update or add to watch history
    const existingHistory = user.watchHistory.find(h => h.video.toString() === videoId);
    if (existingHistory) {
      existingHistory.progress = progress;
      existingHistory.watchedAt = new Date();
    } else {
      user.watchHistory.push({ video: videoId, progress });
    }

    await user.save();
    res.json({ message: 'Watch history updated' });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Analytics Routes
app.get('/api/analytics/popular', async (req, res) => {
  try {
    const popularVideos = await Video.find({ isActive: true })
      .sort({ views: -1 })
      .limit(10);
    
    res.json(popularVideos);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

app.get('/api/analytics/trending', async (req, res) => {
  try {
    const trendingVideos = await Video.find({ isActive: true })
      .sort({ likes: -1, views: -1 })
      .limit(10);
    
    res.json(trendingVideos);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Initialize sample data
app.post('/api/init-data', async (req, res) => {
  try {
    // Check if videos already exist
    const existingVideos = await Video.countDocuments();
    if (existingVideos > 0) {
      return res.json({ message: 'Data already initialized' });
    }

    // Sample videos data
    const sampleVideos = [
      {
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
      // Add more sample videos here...
    ];

    await Video.insertMany(sampleVideos);
    res.json({ message: 'Sample data initialized successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ message: 'Something went wrong!' });
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

