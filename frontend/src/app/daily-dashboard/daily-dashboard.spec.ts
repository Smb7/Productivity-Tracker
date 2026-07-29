import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DailyDashboard } from './daily-dashboard';

describe('DailyDashboard', () => {
  let component: DailyDashboard;
  let fixture: ComponentFixture<DailyDashboard>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DailyDashboard]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DailyDashboard);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
