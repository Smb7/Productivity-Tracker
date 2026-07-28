package net.smb7.productivitytracker.repository;

import net.smb7.productivitytracker.entity.ActivitySession;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.time.LocalDateTime;
import java.util.List;

@Repository
public interface ActivitySessionRepository extends JpaRepository<ActivitySession, Long> {
    List<ActivitySession> findByStartTimeBetween(LocalDateTime start, LocalDateTime end);
}
