import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TrackCardPlaylistComponent } from './track-card-playlist.component';

describe('TrackCardPlaylistComponent', () => {
  let component: TrackCardPlaylistComponent;
  let fixture: ComponentFixture<TrackCardPlaylistComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TrackCardPlaylistComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(TrackCardPlaylistComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
