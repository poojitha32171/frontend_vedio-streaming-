package com.streamhub.repository;

import com.streamhub.entity.Video;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface VideoRepository extends JpaRepository<Video, Long> {
    
    Page<Video> findByIsActiveTrue(Pageable pageable);
    
    Page<Video> findByCategoryAndIsActiveTrue(String category, Pageable pageable);
    
    @Query("SELECT v FROM Video v WHERE v.isActive = true AND " +
           "(LOWER(v.title) LIKE LOWER(CONCAT('%', :search, '%')) OR " +
           "LOWER(v.description) LIKE LOWER(CONCAT('%', :search, '%')) OR " +
           "LOWER(v.genre) LIKE LOWER(CONCAT('%', :search, '%')))")
    Page<Video> searchVideos(@Param("search") String search, Pageable pageable);
    
    @Query("SELECT v FROM Video v WHERE v.isActive = true ORDER BY v.views DESC")
    List<Video> findPopularVideos(Pageable pageable);
    
    @Query("SELECT v FROM Video v WHERE v.isActive = true ORDER BY v.likes DESC, v.views DESC")
    List<Video> findTrendingVideos(Pageable pageable);
    
    @Query("SELECT v FROM Video v WHERE v.isActive = true AND v.category = :category ORDER BY v.views DESC")
    List<Video> findPopularVideosByCategory(@Param("category") String category, Pageable pageable);
}

