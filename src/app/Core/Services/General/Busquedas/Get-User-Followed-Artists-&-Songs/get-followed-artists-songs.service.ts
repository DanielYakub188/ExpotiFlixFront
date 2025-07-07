import { Injectable } from '@angular/core';
import { SpotifyService } from '../../../Spotify/spotify.service';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { map, Observable } from 'rxjs';
import { SpotifyArtistsResponse } from '../../../../../Shared/Models/artists';
import { TracksResponse } from '../../../../../Shared/Models/track-response';
@Injectable({
  providedIn: 'root'
})
export class GetFollowedArtistsSongsService {

  constructor(private spotifyService: SpotifyService, private _http: HttpClient) { }
  private token = this.spotifyService.token

  GetFollowedArtists(): Observable<SpotifyArtistsResponse> {
    const headers = new HttpHeaders({
      Authorization: `Bearer ${this.token}`,
    });

    const url = "http://localhost:8080/me/followed-artists";
    return this._http.get<SpotifyArtistsResponse>(url, { headers })
  }
  GetFollowedSongs() {
    if (!this.token) {
      throw new Error('Token de autenticación no encontrado en localStorage.');
    }
    const headers = new HttpHeaders({
      Authorization: `Bearer ${this.token}`,
    });
    const url = 'http://localhost:8080/me/tracks';
    return this._http.get<TracksResponse>(url, { headers });
  }
}
