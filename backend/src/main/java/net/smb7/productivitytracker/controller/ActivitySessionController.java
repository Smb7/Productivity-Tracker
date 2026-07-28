package net.smb7.productivitytracker.controller;

import net.smb7.productivitytracker.entity.ActivitySession;
import net.smb7.productivitytracker.service.ActivitySessionService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.util.List;

@RestController
@RequestMapping("/api/activity-sessions")
@CrossOrigin(origins = {"http://localhost:4200", "http://localhost"})
public class ActivitySessionController {

    private final ActivitySessionService activitySessionService;

    @Autowired
    public ActivitySessionController(ActivitySessionService activitySessionService) {
        this.activitySessionService = activitySessionService;
    }

    @PostMapping
    public ActivitySession saveActivitySession(@RequestBody ActivitySession activitySession) {
        return activitySessionService.saveActivitySession(activitySession);
    }

    @GetMapping
    public List<ActivitySession> getActivitySessionsByDay(@RequestParam("date") @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate date) {
        return activitySessionService.getActivitySessionsByDay(date);
    }
}
