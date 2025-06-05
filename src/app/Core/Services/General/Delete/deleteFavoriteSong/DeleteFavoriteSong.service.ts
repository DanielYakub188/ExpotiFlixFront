import { Injectable } from '@angular/core';
import { SpotifyService } from '../../../Spotify/spotify.service';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class DeleteFavoriteSongService {

 constructor(
    private spotifyService: SpotifyService,
    private http: HttpClient
  ) {}
  token: string | null = this.spotifyService.token;

  deleteFavoriteSong(trackId: string): Observable<void> {
    const headers: HttpHeaders = new HttpHeaders({
      Authorization: `Bearer ${this.token}`,
    });

    return this.http.delete<void>(
      `https://api.spotify.com/v1/me/tracks?ids=${trackId}`,
      { headers }
    );
  }

}
