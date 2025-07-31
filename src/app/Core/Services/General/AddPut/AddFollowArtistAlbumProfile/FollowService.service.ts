import { Injectable } from '@angular/core';
import { SpotifyService } from '../../../Spotify/spotify.service';
import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../../../../environments/environment';
@Injectable({
  providedIn: 'root'
})
export class FollowServiceService {

  constructor(private spotifyService: SpotifyService, private http: HttpClient) { }
  

  follow(type: 'albums' | 'artist' | 'user' | 'playlists' , ids: string[]): Observable<void> {
    const url = `${environment.baseApiUrl}/me/follow`;
    const params = new HttpParams()
      .set('type', type)
      .set('ids', ids.join(','));

    // ✅ PUT al backend Spring Boot
    return this.http.put<void>(url, null, {params });
  }
}
