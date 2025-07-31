import { Injectable } from '@angular/core';
import { HttpHeaders } from '@angular/common/http';
import { HttpClient } from '@angular/common/http';

import { SpotifyArtistsResponse, Artist,Image } from '../../../../../Shared/Models/artists';
import { Track } from '../../../../../Shared/Models/tracks';
import { TracksResponse } from '../../../../../Shared/Models/track-response';
import { SpotifyService } from '../../../Spotify/spotify.service';
import { environment } from '../../../../../../environments/environment';
@Injectable({
  providedIn: 'root'
})
export class GetTopUserFavoritesService {

constructor(private _http: HttpClient, private spotifyService:SpotifyService) { }

  private token = this.spotifyService.token

  getTopUserFavoritesArtists()
  { 

    return this._http.get<SpotifyArtistsResponse>(`${environment.baseApiUrl}/me/top/artists`);
  }
  
  getTopUserFavoriteTracks()
  { 
    return this._http.get<TracksResponse>(`${environment.baseApiUrl}/me/top/tracks`);
  }
}
