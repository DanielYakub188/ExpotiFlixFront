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

  constructor(private SpotifyService: SpotifyService, private _http: HttpClient) { }
  private token = localStorage.getItem('Auth_Token')?.replace(/^"|"$/g, '');

  GetFollowedArtists(): Observable<SpotifyArtistsResponse> {
    const headers = new HttpHeaders({
      Authorization: `Bearer ${this.token}`,
    });

    const url = "https://api.spotify.com/v1/me/following?type=artist";
    return this._http.get<{ artists: SpotifyArtistsResponse }>(url, { headers }).pipe(
      map(response => response.artists)) // 🔁 Accedemos a la propiedad `artists`
  }
  GetFollowedSongs() {
    if (!this.token) {
      throw new Error('Token de autenticación no encontrado en localStorage.');
    }
    const headers = new HttpHeaders({
      Authorization: `Bearer ${this.token}`,
    });
    const url = 'https://api.spotify.com/v1/me/tracks';
    return this._http.get<TracksResponse>(url, { headers });
  }
}
