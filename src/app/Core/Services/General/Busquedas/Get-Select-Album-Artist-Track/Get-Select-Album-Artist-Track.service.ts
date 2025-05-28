import { Injectable } from '@angular/core';
import { SpotifyService } from '../../../Spotify/spotify.service';
import { HttpClient } from '@angular/common/http';
import { HttpHeaders } from '@angular/common/http';
import { Album } from '../../../../../Shared/Models/tracks';
import { Observable } from 'rxjs';
@Injectable({
  providedIn: 'root'
})
export class GetSelectAlbumArtistTrackService {

  constructor(private spotifyService: SpotifyService, private _http: HttpClient) { }
  private token = localStorage.getItem('Auth_Token')?.replace(/^"|"$/g, '');
  tipos = ['albums', 'artists', 'playlists']
  url: string = 'https://api.spotify.com/v1/albums/{id}';

  SelectQuery<T>(type: string, id: string):Observable<T> {
    const headers = new HttpHeaders({
      Authorization: `Bearer ${this.token}`,
    });

    const url = `https://api.spotify.com/v1/${type}/${id}`;

    return this._http.get<T>(url, { headers });
  }
  
}
