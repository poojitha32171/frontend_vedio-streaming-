package com.streamhub.entity;

import jakarta.persistence.*;
import org.springframework.data.annotation.CreatedDate;
import org.springframework.data.jpa.domain.support.AuditingEntityListener;

import java.time.LocalDateTime;

@Embeddable
@EntityListeners(AuditingEntityListener.class)
public class UserPreferences {
    
    @ElementCollection
    @CollectionTable(name = "user_favorite_genres", joinColumns = @JoinColumn(name = "user_id"))
    @Column(name = "genre")
    private List<String> favoriteGenres = new ArrayList<>();
    
    @Column(name = "parental_control")
    private Boolean parentalControl = false;
    
    @Column(name = "age_rating")
    private String ageRating = "all";
    
    @CreatedDate
    @Column(name = "created_at")
    private LocalDateTime createdAt;
    
    // Constructors
    public UserPreferences() {}
    
    // Getters and Setters
    public List<String> getFavoriteGenres() {
        return favoriteGenres;
    }
    
    public void setFavoriteGenres(List<String> favoriteGenres) {
        this.favoriteGenres = favoriteGenres;
    }
    
    public Boolean getParentalControl() {
        return parentalControl;
    }
    
    public void setParentalControl(Boolean parentalControl) {
        this.parentalControl = parentalControl;
    }
    
    public String getAgeRating() {
        return ageRating;
    }
    
    public void setAgeRating(String ageRating) {
        this.ageRating = ageRating;
    }
    
    public LocalDateTime getCreatedAt() {
        return createdAt;
    }
    
    public void setCreatedAt(LocalDateTime createdAt) {
        this.createdAt = createdAt;
    }
}

