package com.streamhub.controller;

import com.streamhub.dto.VideoDto;
import com.streamhub.service.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/user")
@CrossOrigin(origins = "http://localhost:3000")
public class UserController {
    
    @Autowired
    private UserService userService;
    
    @GetMapping("/watchlist")
    public ResponseEntity<List<VideoDto>> getWatchlist(@RequestHeader("Authorization") String token) {
        try {
            List<VideoDto> watchlist = userService.getWatchlist(token);
            return ResponseEntity.ok(watchlist);
        } catch (Exception e) {
            return ResponseEntity.badRequest().build();
        }
    }
    
    @PostMapping("/watchlist/{videoId}")
    public ResponseEntity<String> addToWatchlist(
            @RequestHeader("Authorization") String token,
            @PathVariable Long videoId) {
        try {
            userService.addToWatchlist(token, videoId);
            return ResponseEntity.ok("Added to watchlist");
        } catch (Exception e) {
            return ResponseEntity.badRequest().body("Failed to add to watchlist");
        }
    }
    
    @DeleteMapping("/watchlist/{videoId}")
    public ResponseEntity<String> removeFromWatchlist(
            @RequestHeader("Authorization") String token,
            @PathVariable Long videoId) {
        try {
            userService.removeFromWatchlist(token, videoId);
            return ResponseEntity.ok("Removed from watchlist");
        } catch (Exception e) {
            return ResponseEntity.badRequest().body("Failed to remove from watchlist");
        }
    }
    
    @GetMapping("/preferences")
    public ResponseEntity<Object> getPreferences(@RequestHeader("Authorization") String token) {
        try {
            Object preferences = userService.getPreferences(token);
            return ResponseEntity.ok(preferences);
        } catch (Exception e) {
            return ResponseEntity.badRequest().build();
        }
    }
    
    @PutMapping("/preferences")
    public ResponseEntity<Object> updatePreferences(
            @RequestHeader("Authorization") String token,
            @RequestBody Object preferences) {
        try {
            Object updatedPreferences = userService.updatePreferences(token, preferences);
            return ResponseEntity.ok(updatedPreferences);
        } catch (Exception e) {
            return ResponseEntity.badRequest().build();
        }
    }
    
    @GetMapping("/history")
    public ResponseEntity<List<Object>> getWatchHistory(@RequestHeader("Authorization") String token) {
        try {
            List<Object> history = userService.getWatchHistory(token);
            return ResponseEntity.ok(history);
        } catch (Exception e) {
            return ResponseEntity.badRequest().build();
        }
    }
    
    @PostMapping("/history")
    public ResponseEntity<String> updateWatchHistory(
            @RequestHeader("Authorization") String token,
            @RequestBody Object historyData) {
        try {
            userService.updateWatchHistory(token, historyData);
            return ResponseEntity.ok("Watch history updated");
        } catch (Exception e) {
            return ResponseEntity.badRequest().body("Failed to update watch history");
        }
    }
}

