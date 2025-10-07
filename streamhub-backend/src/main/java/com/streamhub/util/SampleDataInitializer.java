package com.streamhub.util;

import com.streamhub.entity.Video;
import com.streamhub.repository.VideoRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.context.event.ApplicationReadyEvent;
import org.springframework.context.event.EventListener;
import org.springframework.stereotype.Component;
import org.springframework.transaction.annotation.Transactional;

@Component
public class SampleDataInitializer {
    
    @Autowired
    private VideoRepository videoRepository;
    
    @EventListener(ApplicationReadyEvent.class)
    @Transactional
    public void initializeSampleData() {
        try {
            if (videoRepository.count() == 0) {
                System.out.println("Initializing sample video data...");
                
                // Sample videos
                Video video1 = new Video(
                    "Amazing Nature Documentary",
                    "Explore the wonders of nature in this breathtaking documentary",
                    "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=300&h=200&fit=crop&crop=center",
                    "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4",
                    "documentary",
                    "1:23:45",
                    4.5,
                    "G",
                    "nature",
                    2023
                );
                
                Video video2 = new Video(
                    "Action Movie Trailer",
                    "High-octane action and adventure await",
                    "https://images.unsplash.com/photo-1489599808427-0b0b0b0b0b0b?w=300&h=200&fit=crop&crop=center",
                    "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4",
                    "movies",
                    "2:15:30",
                    4.2,
                    "PG-13",
                    "action",
                    2023
                );
                
                Video video3 = new Video(
                    "Comedy Special",
                    "Laugh out loud with this hilarious comedy show",
                    "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=300&h=200&fit=crop&crop=center",
                    "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4",
                    "tv",
                    "1:45:20",
                    4.8,
                    "PG",
                    "comedy",
                    2023
                );
                
                videoRepository.save(video1);
                videoRepository.save(video2);
                videoRepository.save(video3);
                
                System.out.println("Sample data initialized successfully!");
            } else {
                System.out.println("Sample data already exists, skipping initialization.");
            }
        } catch (Exception e) {
            System.err.println("Error initializing sample data: " + e.getMessage());
            // Don't fail the application startup if sample data fails
        }
    }
}
