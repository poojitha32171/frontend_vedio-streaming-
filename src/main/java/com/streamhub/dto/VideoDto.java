package com.streamhub.dto;

import com.streamhub.entity.Video;

public class VideoDto {
    private Long id;
    private String title;
    private String description;
    private String thumbnail;
    private String videoUrl;
    private String category;
    private String duration;
    private Double rating;
    private String ageRating;
    private String genre;
    private Integer year;
    private Long views;
    private Long likes;
    
    // Constructors
    public VideoDto() {}
    
    public VideoDto(Long id, String title, String description, String thumbnail, String videoUrl,
                   String category, String duration, Double rating, String ageRating,
                   String genre, Integer year, Long views, Long likes) {
        this.id = id;
        this.title = title;
        this.description = description;
        this.thumbnail = thumbnail;
        this.videoUrl = videoUrl;
        this.category = category;
        this.duration = duration;
        this.rating = rating;
        this.ageRating = ageRating;
        this.genre = genre;
        this.year = year;
        this.views = views;
        this.likes = likes;
    }
    
    public static VideoDto fromEntity(Video video) {
        return new VideoDto(
            video.getId(),
            video.getTitle(),
            video.getDescription(),
            video.getThumbnail(),
            video.getVideoUrl(),
            video.getCategory(),
            video.getDuration(),
            video.getRating(),
            video.getAgeRating(),
            video.getGenre(),
            video.getYear(),
            video.getViews(),
            video.getLikes()
        );
    }
    
    // Getters and Setters
    public Long getId() {
        return id;
    }
    
    public void setId(Long id) {
        this.id = id;
    }
    
    public String getTitle() {
        return title;
    }
    
    public void setTitle(String title) {
        this.title = title;
    }
    
    public String getDescription() {
        return description;
    }
    
    public void setDescription(String description) {
        this.description = description;
    }
    
    public String getThumbnail() {
        return thumbnail;
    }
    
    public void setThumbnail(String thumbnail) {
        this.thumbnail = thumbnail;
    }
    
    public String getVideoUrl() {
        return videoUrl;
    }
    
    public void setVideoUrl(String videoUrl) {
        this.videoUrl = videoUrl;
    }
    
    public String getCategory() {
        return category;
    }
    
    public void setCategory(String category) {
        this.category = category;
    }
    
    public String getDuration() {
        return duration;
    }
    
    public void setDuration(String duration) {
        this.duration = duration;
    }
    
    public Double getRating() {
        return rating;
    }
    
    public void setRating(Double rating) {
        this.rating = rating;
    }
    
    public String getAgeRating() {
        return ageRating;
    }
    
    public void setAgeRating(String ageRating) {
        this.ageRating = ageRating;
    }
    
    public String getGenre() {
        return genre;
    }
    
    public void setGenre(String genre) {
        this.genre = genre;
    }
    
    public Integer getYear() {
        return year;
    }
    
    public void setYear(Integer year) {
        this.year = year;
    }
    
    public Long getViews() {
        return views;
    }
    
    public void setViews(Long views) {
        this.views = views;
    }
    
    public Long getLikes() {
        return likes;
    }
    
    public void setLikes(Long likes) {
        this.likes = likes;
    }
}

