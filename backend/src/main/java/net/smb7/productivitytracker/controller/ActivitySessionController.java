package net.smb7.productivitytracker.controller;

import net.smb7.productivitytracker.entity.ActivitySession;
import net.smb7.productivitytracker.service.ActivitySessionService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.util.List;

@RestController
@RequestMapping("/api/sessions")
@CrossOrigin("*")
public class ActivitySessionController {

    private final ActivitySessionService activitySessionService;

    @Autowired
    public ActivitySessionController(ActivitySessionService activitySessionService) {
        this.activitySessionService = activitySessionService;
    }

    @GetMapping("/today")
    public List<ActivitySession> getTodaySessions() {
        // The server automatically calculates today's date
        java.time.LocalDate today = java.time.LocalDate.now();
        return activitySessionService.getActivitySessionsByDay(today);
    }

    @PostMapping
    public ActivitySession saveActivitySession(@RequestBody ActivitySession activitySession) {
        return activitySessionService.saveActivitySession(activitySession);
    }
}
