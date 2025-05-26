import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PlaylistCardProfileComponent } from './playlist-card-profile.component';

describe('PlaylistCardProfileComponent', () => {
  let component: PlaylistCardProfileComponent;
  let fixture: ComponentFixture<PlaylistCardProfileComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PlaylistCardProfileComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(PlaylistCardProfileComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
