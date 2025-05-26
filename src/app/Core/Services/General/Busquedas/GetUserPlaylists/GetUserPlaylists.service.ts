import { Injectable } from '@angular/core';

import { SpotifyService } from '../../../Spotify/spotify.service';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { MyPlaylistsResponse } from '../../../../../Shared/Models/myplaylist-response';
@Injectable({
  providedIn: 'root'
})
export class GetUserPlaylistsService {

  constructor(private SpotifyService: SpotifyService, private _http: HttpClient) { }

  private token = localStorage.getItem('Auth_Token')?.replace(/^"|"$/g, '');

GetMyPersonalPlaylists(): Observable<MyPlaylistsResponse> {
  const token = localStorage.getItem('Auth_Token')?.replace(/^"|"$/g, '');
  if (!token) throw new Error('Token no encontrado');

  const headers = new HttpHeaders({
    Authorization: `Bearer ${token}`,
  });

  const url = "https://api.spotify.com/v1/me/playlists";
  return this._http.get<MyPlaylistsResponse>(url, { headers });
}

  GetUsersPlayList(user: string) { }

}
