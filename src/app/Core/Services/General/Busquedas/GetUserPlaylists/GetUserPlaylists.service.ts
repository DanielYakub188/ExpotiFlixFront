import { Injectable } from '@angular/core';

import { SpotifyService } from '../../../Spotify/spotify.service';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { MyPlaylistsResponse } from '../../../../../Shared/Models/myplaylist-response';
import { environment } from '../../../../../../environments/environment';
@Injectable({
  providedIn: 'root'
})
export class GetUserPlaylistsService {

  constructor(private spotifyService: SpotifyService, private _http: HttpClient) { }

  private token = this.spotifyService.token

GetMyPersonalPlaylists(): Observable<MyPlaylistsResponse> {
  
  const url = `${environment.baseApiUrl}/me/playlists`;
  return this._http.get<MyPlaylistsResponse>(url);
}

  GetUsersPlayList(user: string) { }

}
