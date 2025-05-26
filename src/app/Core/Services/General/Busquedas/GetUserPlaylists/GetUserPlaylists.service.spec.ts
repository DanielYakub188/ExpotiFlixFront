/* tslint:disable:no-unused-variable */

import { TestBed, async, inject } from '@angular/core/testing';
import { GetUserPlaylistsService } from './GetUserPlaylists.service';

describe('Service: GetUserPlaylists', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [GetUserPlaylistsService]
    });
  });

  it('should ...', inject([GetUserPlaylistsService], (service: GetUserPlaylistsService) => {
    expect(service).toBeTruthy();
  }));
});
