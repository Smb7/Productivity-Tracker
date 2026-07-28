import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivityTrackerService } from '../activity-tracker.service';
import { ActivitySession } from '../activity-session.model';

@Component({
  selector: 'app-daily-dashboard',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './daily-dashboard.component.html',
  styleUrls: ['./daily-dashboard.component.css']
})
export class DailyDashboardComponent implements OnInit {
  sessions: ActivitySession[] = [];
  summary: { [category: string]: number } = {};

  constructor(private activityTrackerService: ActivityTrackerService) {}

  ngOnInit() {
    this.activityTrackerService.getTodaySessions().subscribe(sessions => {
      this.sessions = sessions;
      this.calculateSummary();
    });
  }

  calculateSummary() {
    this.summary = this.sessions.reduce((acc, session) => {
      acc[session.category] = (acc[session.category] || 0) + session.duration;
      return acc;
    }, {} as { [category: string]: number });
  }

  objectKeys(obj: object) {
    return Object.keys(obj);
  }
}
