import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TrackCardAlbumComponent } from './track-card-album.component';

describe('TrackCardAlbumComponent', () => {
  let component: TrackCardAlbumComponent;
  let fixture: ComponentFixture<TrackCardAlbumComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TrackCardAlbumComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(TrackCardAlbumComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
