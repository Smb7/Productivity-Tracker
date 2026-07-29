import { Component } from '@angular/core';
import { TimerComponent } from './timer/timer';
import { DailyDashboardComponent } from './daily-dashboard/daily-dashboard';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [TimerComponent, DailyDashboardComponent], // <-- Add them here
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class AppComponent {
  title = 'frontend';
}
