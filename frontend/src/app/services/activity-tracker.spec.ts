import { TestBed } from '@angular/core/testing';

import { ActivityTracker } from './activity-tracker';

describe('ActivityTracker', () => {
  let service: ActivityTracker;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ActivityTracker);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
