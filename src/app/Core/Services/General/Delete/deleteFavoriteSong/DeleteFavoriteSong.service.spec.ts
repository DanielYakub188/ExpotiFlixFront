/* tslint:disable:no-unused-variable */

import { TestBed, async, inject } from '@angular/core/testing';
import { DeleteFavoriteSongService } from './DeleteFavoriteSong.service';

describe('Service: DeleteFavoriteSong', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [DeleteFavoriteSongService]
    });
  });

  it('should ...', inject([DeleteFavoriteSongService], (service: DeleteFavoriteSongService) => {
    expect(service).toBeTruthy();
  }));
});
