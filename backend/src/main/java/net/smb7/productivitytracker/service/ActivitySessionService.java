package net.smb7.productivitytracker.service;

import net.smb7.productivitytracker.entity.ActivitySession;
import net.smb7.productivitytracker.repository.ActivitySessionRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.List;

@Service
public class ActivitySessionService {

    private final ActivitySessionRepository activitySessionRepository;

    @Autowired
    public ActivitySessionService(ActivitySessionRepository activitySessionRepository) {
        this.activitySessionRepository = activitySessionRepository;
    }

    public ActivitySession saveActivitySession(ActivitySession activitySession) {
        return activitySessionRepository.save(activitySession);
    }

    public List<ActivitySession> getActivitySessionsByDay(LocalDate date) {
        LocalDateTime startOfDay = date.atStartOfDay();
        LocalDateTime endOfDay = date.plusDays(1).atStartOfDay();
        return activitySessionRepository.findByStartTimeBetween(startOfDay, endOfDay);
    }
}
