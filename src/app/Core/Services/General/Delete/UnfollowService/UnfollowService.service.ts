import { Injectable } from '@angular/core';
import { SpotifyService } from '../../../Spotify/spotify.service';
import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../../../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class UnfollowServiceService {

  constructor(private spotifyService: SpotifyService, private http: HttpClient) { }
  private apiUrl = `${environment.baseApiUrl}/me/unfollow`;

    unfollow(type: 'albums' | 'artist' | 'user' | 'playlists', ids: string[]): Observable<void> {

    const params = new HttpParams()
      .set('type', type)
      .set('ids', ids.join(','));

    // ✅ DELETE al backend Spring Boot
    return this.http.delete<void>(this.apiUrl, {params});
  }
}
