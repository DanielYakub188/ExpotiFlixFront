/* tslint:disable:no-unused-variable */

import { TestBed, async, inject } from '@angular/core/testing';
import { AddNewFavoriteSongService } from './addNewFavoriteSong.service';

describe('Service: AddNewFavoriteSong', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [AddNewFavoriteSongService]
    });
  });

  it('should ...', inject([AddNewFavoriteSongService], (service: AddNewFavoriteSongService) => {
    expect(service).toBeTruthy();
  }));
});
