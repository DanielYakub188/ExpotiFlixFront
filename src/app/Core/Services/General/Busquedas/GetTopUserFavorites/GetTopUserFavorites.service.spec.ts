/* tslint:disable:no-unused-variable */

import { TestBed, async, inject } from '@angular/core/testing';
import { GetTopUserFavoritesService } from './GetTopUserFavorites.service';

describe('Service: GetTopUserFavorites', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [GetTopUserFavoritesService]
    });
  });

  it('should ...', inject([GetTopUserFavoritesService], (service: GetTopUserFavoritesService) => {
    expect(service).toBeTruthy();
  }));
});
