package com.streamhub.controller;

import com.streamhub.dto.VideoDto;
import com.streamhub.entity.Video;
import com.streamhub.service.VideoService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/videos")
@CrossOrigin(origins = "http://localhost:3000")
public class VideoController {
    
    @Autowired
    private VideoService videoService;
    
    @GetMapping
    public ResponseEntity<Page<VideoDto>> getVideos(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "20") int size,
            @RequestParam(required = false) String category,
            @RequestParam(required = false) String search) {
        
        Pageable pageable = PageRequest.of(page, size);
        Page<VideoDto> videos;
        
        if (search != null && !search.trim().isEmpty()) {
            videos = videoService.searchVideos(search, pageable);
        } else if (category != null && !category.equals("all")) {
            videos = videoService.getVideosByCategory(category, pageable);
        } else {
            videos = videoService.getAllVideos(pageable);
        }
        
        return ResponseEntity.ok(videos);
    }
    
    @GetMapping("/{id}")
    public ResponseEntity<VideoDto> getVideo(@PathVariable Long id) {
        try {
            VideoDto video = videoService.getVideoById(id);
            return ResponseEntity.ok(video);
        } catch (Exception e) {
            return ResponseEntity.notFound().build();
        }
    }
    
    @PostMapping
    public ResponseEntity<VideoDto> createVideo(@RequestBody VideoDto videoDto) {
        try {
            VideoDto createdVideo = videoService.createVideo(videoDto);
            return ResponseEntity.ok(createdVideo);
        } catch (Exception e) {
            return ResponseEntity.badRequest().build();
        }
    }
    
    @PutMapping("/{id}")
    public ResponseEntity<VideoDto> updateVideo(@PathVariable Long id, @RequestBody VideoDto videoDto) {
        try {
            VideoDto updatedVideo = videoService.updateVideo(id, videoDto);
            return ResponseEntity.ok(updatedVideo);
        } catch (Exception e) {
            return ResponseEntity.badRequest().build();
        }
    }
    
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteVideo(@PathVariable Long id) {
        try {
            videoService.deleteVideo(id);
            return ResponseEntity.ok().build();
        } catch (Exception e) {
            return ResponseEntity.badRequest().build();
        }
    }
    
    @GetMapping("/popular")
    public ResponseEntity<List<VideoDto>> getPopularVideos(
            @RequestParam(defaultValue = "10") int limit) {
        List<VideoDto> videos = videoService.getPopularVideos(limit);
        return ResponseEntity.ok(videos);
    }
    
    @GetMapping("/trending")
    public ResponseEntity<List<VideoDto>> getTrendingVideos(
            @RequestParam(defaultValue = "10") int limit) {
        List<VideoDto> videos = videoService.getTrendingVideos(limit);
        return ResponseEntity.ok(videos);
    }
}

