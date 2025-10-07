package com.streamhub.service;

import com.streamhub.entity.Video;
import com.streamhub.repository.VideoRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class VideoService {
    
    @Autowired
    private VideoRepository videoRepository;
    
    public Page<Video> getAllVideos(Pageable pageable) {
        return videoRepository.findByIsActiveTrue(pageable);
    }
    
    public Page<Video> getVideosByCategory(String category, Pageable pageable) {
        return videoRepository.findByCategoryAndIsActiveTrue(category, pageable);
    }
    
    public Page<Video> searchVideos(String search, Pageable pageable) {
        return videoRepository.searchVideos(search, pageable);
    }
    
    public Video getVideoById(Long id) {
        Optional<Video> video = videoRepository.findById(id);
        if (video.isPresent()) {
            Video v = video.get();
            v.setViews(v.getViews() + 1);
            videoRepository.save(v);
            return v;
        }
        throw new RuntimeException("Video not found");
    }
    
    public Video createVideo(Video video) {
        return videoRepository.save(video);
    }
    
    public Video updateVideo(Long id, Video videoDetails) {
        Optional<Video> videoOpt = videoRepository.findById(id);
        if (videoOpt.isPresent()) {
            Video video = videoOpt.get();
            video.setTitle(videoDetails.getTitle());
            video.setDescription(videoDetails.getDescription());
            video.setThumbnail(videoDetails.getThumbnail());
            video.setVideoUrl(videoDetails.getVideoUrl());
            video.setCategory(videoDetails.getCategory());
            video.setDuration(videoDetails.getDuration());
            video.setRating(videoDetails.getRating());
            video.setAgeRating(videoDetails.getAgeRating());
            video.setGenre(videoDetails.getGenre());
            video.setYear(videoDetails.getYear());
            return videoRepository.save(video);
        }
        throw new RuntimeException("Video not found");
    }
    
    public void deleteVideo(Long id) {
        Optional<Video> videoOpt = videoRepository.findById(id);
        if (videoOpt.isPresent()) {
            Video video = videoOpt.get();
            video.setIsActive(false);
            videoRepository.save(video);
        } else {
            throw new RuntimeException("Video not found");
        }
    }
    
    public List<Video> getPopularVideos(int limit) {
        Pageable pageable = PageRequest.of(0, limit);
        return videoRepository.findPopularVideos(pageable);
    }
    
    public List<Video> getTrendingVideos(int limit) {
        Pageable pageable = PageRequest.of(0, limit);
        return videoRepository.findTrendingVideos(pageable);
    }
}

