import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivityTrackerService } from '../services/activity-tracker';
import { ActivitySession } from '../models/activity-session';

@Component({
  selector: 'app-daily-dashboard',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './daily-dashboard.html',
  styleUrls: ['./daily-dashboard.css']
})
export class DailyDashboardComponent implements OnInit {
  sessions: ActivitySession[] = [];
  summary: { [category: string]: number } = {};

  constructor(private activityTrackerService: ActivityTrackerService) {}

  ngOnInit(): void {
    this.fetchSessions();
  }

  fetchSessions(): void {
    this.activityTrackerService.getTodaySessions().subscribe((data: ActivitySession[]) => {
      this.sessions = data;
      this.calculateSummary();
    });
  }

  calculateSummary(): void {
    this.summary = {};
    this.sessions.forEach(session => {
      if (this.summary[session.category]) {
        this.summary[session.category] += session.durationMinutes;
      } else {
        this.summary[session.category] = session.durationMinutes;
      }
    });
  }
}
