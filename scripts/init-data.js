const mongoose = require('mongoose');

// Connect to MongoDB
mongoose.connect('mongodb://localhost:27017/streamhub', {
  useNewUrlParser: true,
  useUnifiedTopology: true,
});

const Video = require('../models/Video');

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
  {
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
  }
];

async function initializeData() {
  try {
    console.log('Initializing sample data...');
    
    // Clear existing videos
    await Video.deleteMany({});
    console.log('Cleared existing videos');
    
    // Insert sample videos
    await Video.insertMany(sampleVideos);
    console.log(`Inserted ${sampleVideos.length} sample videos`);
    
    console.log('Sample data initialization completed!');
    process.exit(0);
  } catch (error) {
    console.error('Error initializing data:', error);
    process.exit(1);
  }
}

initializeData();

