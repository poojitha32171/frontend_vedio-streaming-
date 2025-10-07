package com.streamhub.repository;

import com.streamhub.entity.WatchHistory;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface WatchHistoryRepository extends JpaRepository<WatchHistory, Long> {
    
    List<WatchHistory> findByUserIdOrderByWatchedAtDesc(Long userId);
    
    Optional<WatchHistory> findByUserIdAndVideoId(Long userId, Long videoId);
    
    @Query("SELECT wh FROM WatchHistory wh WHERE wh.user.id = :userId ORDER BY wh.watchedAt DESC")
    Page<WatchHistory> findByUserIdWithPagination(@Param("userId") Long userId, Pageable pageable);
}

