import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ActivitySession } from '../models/activity-session';

@Injectable({
  providedIn: 'root'
})
export class ActivityTrackerService {
  private apiUrl = 'http://localhost:8080/api/sessions';

  constructor(private http: HttpClient) { }

  addActivity(session: ActivitySession): Observable<ActivitySession> {
    return this.http.post<ActivitySession>(this.apiUrl, session);
  }

  getTodaySessions(): Observable<ActivitySession[]> {
    return this.http.get<ActivitySession[]>(`${this.apiUrl}/today`);
  }
}
