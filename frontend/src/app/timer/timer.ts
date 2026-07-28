import { Component, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { interval, Subscription } from 'rxjs';
import { ActivityTrackerService } from '../services/activity-tracker';
import { ActivitySession } from '../models/activity-session';

@Component({
  selector: 'app-timer',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './timer.html',
  styleUrls: ['./timer.css']
})
export class TimerComponent implements OnDestroy {
  categories = ['School', 'Gaming', 'Personal Projects', 'Other'];
  selectedCategory = this.categories[0];
  activityName = '';

  elapsedTime = 0;
  timer: Subscription | undefined;
  startTime: Date | undefined;

  constructor(private activityTrackerService: ActivityTrackerService) {}

  startTimer() {
    this.startTime = new Date();
    this.timer = interval(1000).subscribe(() => {
      this.elapsedTime++;
    });
  }

  pauseTimer() {
    if (this.timer) {
      this.timer.unsubscribe();
      this.timer = undefined;
    }
  }

  endTimer() {
    if (this.startTime) {
      const endTime = new Date();
      const duration = Math.round((endTime.getTime() - this.startTime.getTime()) / 60000); // Duration in minutes

      const newSession: ActivitySession = {
        category: this.selectedCategory,
        activityName: this.activityName,
        startTime: this.startTime,
        endTime: endTime,
        durationMinutes: duration // <-- Change this key to durationMinutes
      };

      this.activityTrackerService.addActivity(newSession).subscribe(() => {
        this.resetTimer();
      });
    }
  }

  resetTimer() {
    this.pauseTimer();
    this.elapsedTime = 0;
    this.activityName = '';
    this.selectedCategory = this.categories[0];
    this.startTime = undefined;
  }

  formatTime(seconds: number): string {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${this.pad(minutes)}:${this.pad(remainingSeconds)}`;
  }

  pad(num: number): string {
    return num < 10 ? '0' + num : num.toString();
  }

  ngOnDestroy() {
    this.pauseTimer();
  }
}
