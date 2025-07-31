import { Injectable } from '@angular/core';
import { SpotifyService } from '../../../Spotify/spotify.service';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { map, Observable } from 'rxjs';
import { SpotifyArtistsResponse } from '../../../../../Shared/Models/artists';
import { TracksResponse } from '../../../../../Shared/Models/track-response';
import { environment } from '../../../../../../environments/environment';
@Injectable({
  providedIn: 'root'
})
export class GetFollowedArtistsSongsService {

  constructor(private spotifyService: SpotifyService, private _http: HttpClient) { }
  private token = this.spotifyService.token
  
  GetFollowedArtists(): Observable<SpotifyArtistsResponse> {

    const url = `${environment.baseApiUrl}/me/followed-artists`;
    return this._http.get<SpotifyArtistsResponse>(url)
  }
  GetFollowedSongs() {

    const url = `${environment.baseApiUrl}/me/tracks`;
    return this._http.get<TracksResponse>(url);
  }
}
