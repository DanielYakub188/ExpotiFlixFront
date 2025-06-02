import { Injectable } from '@angular/core';
import { SpotifyService } from '../../../Spotify/spotify.service';
import { HttpClient } from '@angular/common/http';
import { HttpHeaders } from '@angular/common/http';
import { MyPlaylistsResponse } from '../../../../../Shared/Models/myplaylist-response';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class GetUserFollowedPlaylistService {

  constructor(private spotifyService: SpotifyService, private _http: HttpClient) { }
  private token = localStorage.getItem('Auth_Token')?.replace(/^"|"$/g, '');

  GetUserFollowedPlaylist(userId:string):Observable<MyPlaylistsResponse> {

    const headers = new HttpHeaders({
      Authorization: `Bearer ${this.token}`,
    });

    const url = `https://api.spotify.com/v1/users/${userId}/playlists`;
    return this._http.get<MyPlaylistsResponse>(url, { headers })
  }
}
