import { TestBed } from '@angular/core/testing';

import { GetFollowedArtistsSongsService } from './get-followed-artists-songs.service';

describe('GetFollowedArtistsSongsService', () => {
  let service: GetFollowedArtistsSongsService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(GetFollowedArtistsSongsService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
