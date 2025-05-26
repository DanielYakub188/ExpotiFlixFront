import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TrackCardProfileComponent } from './track-card-profile.component';

describe('TrackCardProfileComponent', () => {
  let component: TrackCardProfileComponent;
  let fixture: ComponentFixture<TrackCardProfileComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TrackCardProfileComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(TrackCardProfileComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
