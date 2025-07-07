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

    const url=`http://localhost:8080/me/tracks?ids=${trackId}`;

    const headers: HttpHeaders = new HttpHeaders({
      Authorization: `Bearer ${this.token}`,
    });

    return this.http.delete<void>(
      url,
      { headers }
    );
  }

}
