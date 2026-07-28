import { Component } from '@angular/core';
import { TimerComponent } from './timer/timer';
import { DailyDashboardComponent } from './daily-dashboard/daily-dashboard.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [TimerComponent, DailyDashboardComponent],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class App {
}
