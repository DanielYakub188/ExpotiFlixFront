/* tslint:disable:no-unused-variable */

import { TestBed, async, inject } from '@angular/core/testing';
import { CheckUsersAnyService } from './Check-User\'s-Any.service';

describe('Service: CheckUsersAny', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [CheckUsersAnyService]
    });
  });

  it('should ...', inject([CheckUsersAnyService], (service: CheckUsersAnyService) => {
    expect(service).toBeTruthy();
  }));
});
