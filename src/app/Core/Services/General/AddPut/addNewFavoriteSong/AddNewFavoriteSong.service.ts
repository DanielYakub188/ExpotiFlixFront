import { Injectable} from '@angular/core';
import { Observable } from 'rxjs';
import { SpotifyService } from '../../../Spotify/spotify.service';
import { HttpClient, HttpHeaders } from '@angular/common/http';
@Injectable({
  providedIn: 'root'
})
export class AddNewFavoriteSongService {

  constructor(private spotifyService: SpotifyService, private http: HttpClient) { }
  token: string | null = this.spotifyService.token;

  addNewFavoriteSong(trackId: string): Observable<void> {
    const token: string | null = this.spotifyService.token;
    const headers: HttpHeaders = new HttpHeaders({
      Authorization: `Bearer ${token}`,
    });

    return this.http.put<void>(
      `https://api.spotify.com/v1/me/tracks?ids=${trackId}`,
      null,
      { headers }
    );
  }

}
