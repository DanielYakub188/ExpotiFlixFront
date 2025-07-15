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

  private token = this.spotifyService.token;

  tipos = ['albums', 'artists', 'playlists']


  SelectQuery<T>(path: string, params: { [key: string]: string } = {}): Observable<T> {
    const headers = new HttpHeaders({
      Authorization: `Bearer ${this.token}`,
    });

    // Construir la cadena de parámetros
    const queryString = new URLSearchParams(params).toString();
    const url = `https://api.spotify.com/v1/${path}${queryString ? '?' + queryString : ''}`;

    return this._http.get<T>(url, { headers });
  }
  
  // Verificar si sigue a artista o usuario
  checkIfFollowing(type: 'artist' | 'user', ids: string[]): Observable<boolean[]> {
    const headers = new HttpHeaders({
      Authorization: `Bearer ${this.token}`,
    });

    const url = `http://localhost:8080/me/following?type=${type}&ids=${ids.join(',')}`;
    return this._http.get<boolean[]>(url, { headers });
  }

  checkFavoritas(ids: string[]): Observable<boolean[]>{
    const headers = new HttpHeaders({
      Authorization: `Bearer ${this.token}`
    });

    const url = `http://localhost:8080/me/tracks/contains?ids=${ids.join(',')}`;
    return this._http.get<boolean[]>(url, { headers });
  }

}
