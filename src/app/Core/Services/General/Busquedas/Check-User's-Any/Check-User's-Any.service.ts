import { Injectable } from '@angular/core';
import { SpotifyService } from '../../../Spotify/spotify.service';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { HttpHeaders } from '@angular/common/http';
@Injectable({
  providedIn: 'root'
})
export class CheckUsersAnyService {

  constructor(private spotifyService: SpotifyService, private _http: HttpClient) { }

  private token = localStorage.getItem('Auth_Token')?.replace(/^"|"$/g, '');
  tipos = ['albums', 'artists', 'playlists']
  //URL de check user's saved albums :            https://api.spotify.com/v1/me/albums/contains?ids=
  //URL de check user's followed playlist:        https://api.spotify.com/v1/playlists/{playlist_id}/followers/contains
  //URL de check user's saved track :             https://api.spotify.com/v1/me/tracks/contains?ids=


  //URL de check user's followed artist or user:  https://api.spotify.com/v1/me/following/contains  
  // https://api.spotify.com/v1/me/following/contains?type=artist&ids=
  // https://api.spotify.com/v1/me/following/contains?type=user&ids=


  SelectQuery<T>(path: string, params: { [key: string]: string } = {}): Observable<T> {
    const headers = new HttpHeaders({
      Authorization: `Bearer ${this.token}`,
    });

    // Construir la cadena de parámetros
    const queryString = new URLSearchParams(params).toString();
    const url = `https://api.spotify.com/v1/${path}${queryString ? '?' + queryString : ''}`;

    return this._http.get<T>(url, { headers });
  }

}
