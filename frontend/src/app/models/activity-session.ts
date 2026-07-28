export interface ActivitySession {
  id?: number;
  activityName: string;
  category: string;
  startTime: Date;
  endTime: Date;
  durationMinutes: number;
}
