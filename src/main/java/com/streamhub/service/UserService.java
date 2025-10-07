package com.streamhub.service;

import com.streamhub.entity.User;
import com.streamhub.entity.Video;
import com.streamhub.repository.UserRepository;
import com.streamhub.repository.VideoRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class UserService {
    
    @Autowired
    private UserRepository userRepository;
    
    @Autowired
    private VideoRepository videoRepository;
    
    @Autowired
    private AuthService authService;
    
    public List<Video> getWatchlist(String token) {
        User user = authService.getUserFromToken(token);
        return user.getWatchlist();
    }
    
    public void addToWatchlist(String token, Long videoId) {
        User user = authService.getUserFromToken(token);
        Video video = videoRepository.findById(videoId)
            .orElseThrow(() -> new RuntimeException("Video not found"));
        
        if (!user.getWatchlist().contains(video)) {
            user.getWatchlist().add(video);
            userRepository.save(user);
        }
    }
    
    public void removeFromWatchlist(String token, Long videoId) {
        User user = authService.getUserFromToken(token);
        user.getWatchlist().removeIf(video -> video.getId().equals(videoId));
        userRepository.save(user);
    }
    
    public Object getPreferences(String token) {
        User user = authService.getUserFromToken(token);
        return user.getPreferences();
    }
    
    public Object updatePreferences(String token, Object preferences) {
        User user = authService.getUserFromToken(token);
        // Update preferences logic here
        userRepository.save(user);
        return user.getPreferences();
    }
    
    public List<Object> getWatchHistory(String token) {
        User user = authService.getUserFromToken(token);
        return user.getWatchHistory().stream()
            .map(history -> (Object) history)
            .toList();
    }
    
    public void updateWatchHistory(String token, Object historyData) {
        User user = authService.getUserFromToken(token);
        // Update watch history logic here
        userRepository.save(user);
    }
}

