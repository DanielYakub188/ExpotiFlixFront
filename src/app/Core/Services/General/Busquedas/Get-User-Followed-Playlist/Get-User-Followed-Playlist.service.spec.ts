/* tslint:disable:no-unused-variable */

import { TestBed, async, inject } from '@angular/core/testing';
import { GetUserFollowedPlaylistService } from './Get-User-Followed-Playlist.service';

describe('Service: GetUserFollowedPlaylist', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [GetUserFollowedPlaylistService]
    });
  });

  it('should ...', inject([GetUserFollowedPlaylistService], (service: GetUserFollowedPlaylistService) => {
    expect(service).toBeTruthy();
  }));
});
