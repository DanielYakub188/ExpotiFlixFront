import { Injectable } from '@angular/core';
import { SpotifyService } from '../../../Spotify/spotify.service';
import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class FollowServiceService {

  constructor(private spotifyService: SpotifyService, private http: HttpClient) { }
  private apiUrl = 'http://localhost:8080/me/follow';

  follow(type: 'albums' | 'artist' | 'user' | 'playlists' , ids: string[]): Observable<void> {
    if (!this.spotifyService.token) {
      throw new Error('Token de autenticación no encontrado.');
    }

    const headers = new HttpHeaders({
      Authorization: `Bearer ${this.spotifyService.token}`
    });

    const params = new HttpParams()
      .set('type', type)
      .set('ids', ids.join(','));

    // ✅ PUT al backend Spring Boot
    return this.http.put<void>(this.apiUrl, null, { headers, params });
  }
}
