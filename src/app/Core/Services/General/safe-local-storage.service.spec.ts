import { TestBed } from '@angular/core/testing';

import { SafeLocalStorageService } from './safe-local-storage.service';

describe('SafeLocalStorageService', () => {
  let service: SafeLocalStorageService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(SafeLocalStorageService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
