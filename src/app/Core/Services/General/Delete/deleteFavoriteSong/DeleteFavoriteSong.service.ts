import { Injectable } from '@angular/core';
import { SpotifyService } from '../../../Spotify/spotify.service';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../../../../environments/environment';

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

    const url=`${environment.baseApiUrl}/me/tracks?ids=${trackId}`;

    return this.http.delete<void>(
      url
    );
  }

}
