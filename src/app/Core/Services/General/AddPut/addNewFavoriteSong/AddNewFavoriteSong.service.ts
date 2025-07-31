import { Injectable} from '@angular/core';
import { Observable } from 'rxjs';
import { SpotifyService } from '../../../Spotify/spotify.service';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { environment } from '../../../../../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class AddNewFavoriteSongService {

  constructor(private spotifyService: SpotifyService, private http: HttpClient) { }
  token: string | null = this.spotifyService.token;

  baseApiUrl = environment.baseApiUrl;
  addNewFavoriteSong(trackId: string): Observable<void> {

    return this.http.put<void>(
      `${environment.baseApiUrl}/me/tracks?ids=${trackId}`,
      null,
    );
  }

}
