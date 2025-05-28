/* tslint:disable:no-unused-variable */

import { TestBed, async, inject } from '@angular/core/testing';
import { GetSelectAlbumArtistTrackService } from './Get-Select-Album-Artist-Track.service';

describe('Service: GetSelectAlbumArtistTrack', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [GetSelectAlbumArtistTrackService]
    });
  });

  it('should ...', inject([GetSelectAlbumArtistTrackService], (service: GetSelectAlbumArtistTrackService) => {
    expect(service).toBeTruthy();
  }));
});
