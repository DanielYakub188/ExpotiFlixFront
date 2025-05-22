import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UserCardProfileComponent } from './user-card-profile.component';

describe('UserCardProfileComponent', () => {
  let component: UserCardProfileComponent;
  let fixture: ComponentFixture<UserCardProfileComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [UserCardProfileComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(UserCardProfileComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
