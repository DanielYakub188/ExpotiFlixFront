/* tslint:disable:no-unused-variable */

import { TestBed, async, inject } from '@angular/core/testing';
import { UnfollowServiceService } from './UnfollowService.service';

describe('Service: UnfollowService', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [UnfollowServiceService]
    });
  });

  it('should ...', inject([UnfollowServiceService], (service: UnfollowServiceService) => {
    expect(service).toBeTruthy();
  }));
});
