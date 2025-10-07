package com.streamhub.util;

import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.PreparedStatement;
import java.sql.SQLException;

public class DatabaseInitializer {
    
    public static void initializeSampleData() {
        String url = "jdbc:mysql://localhost:3306/streamhub";
        String username = "root";
        String password = "password";
        
        try (Connection connection = DriverManager.getConnection(url, username, password)) {
            // Sample videos data
            String[] videos = {
                "INSERT INTO videos (title, description, thumbnail, video_url, category, duration, rating, age_rating, genre, year, views, likes, is_active) VALUES " +
                "('Amazing Nature Documentary', 'Explore the wonders of nature in this breathtaking documentary', " +
                "'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=300&h=200&fit=crop&crop=center', " +
                "'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4', " +
                "'documentary', '1:23:45', 4.5, 'G', 'nature', 2023, 0, 0, true)",
                
                "INSERT INTO videos (title, description, thumbnail, video_url, category, duration, rating, age_rating, genre, year, views, likes, is_active) VALUES " +
                "('Action Movie Trailer', 'High-octane action and adventure await', " +
                "'https://images.unsplash.com/photo-1489599808427-0b0b0b0b0b0b?w=300&h=200&fit=crop&crop=center', " +
                "'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4', " +
                "'movies', '2:15:30', 4.2, 'PG-13', 'action', 2023, 0, 0, true)",
                
                "INSERT INTO videos (title, description, thumbnail, video_url, category, duration, rating, age_rating, genre, year, views, likes, is_active) VALUES " +
                "('Comedy Special', 'Laugh out loud with this hilarious comedy show', " +
                "'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=300&h=200&fit=crop&crop=center', " +
                "'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4', " +
                "'tv', '1:45:20', 4.8, 'PG', 'comedy', 2023, 0, 0, true)"
            };
            
            for (String sql : videos) {
                try (PreparedStatement statement = connection.prepareStatement(sql)) {
                    statement.executeUpdate();
                }
            }
            
            System.out.println("Sample data initialized successfully!");
            
        } catch (SQLException e) {
            System.err.println("Error initializing sample data: " + e.getMessage());
        }
    }
    
    public static void main(String[] args) {
        initializeSampleData();
    }
}

