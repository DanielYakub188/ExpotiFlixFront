import { Injectable } from '@angular/core';
import { SpotifyService } from '../../../Spotify/spotify.service';
import { HttpClient } from '@angular/common/http';
import { HttpHeaders } from '@angular/common/http';
import { Album, AlbumResponse, Track } from '../../../../../Shared/Models/tracks';
import { Artist } from '../../../../../Shared/Models/artists';
import { Observable } from 'rxjs';
import { Playlist } from '../../../../../Shared/Models/myplaylist-response';
@Injectable({
  providedIn: 'root'
})
export class GetSelectAlbumArtistTrackService {

  constructor(private spotifyService: SpotifyService, private _http: HttpClient) { }
  private token = this.spotifyService.token;

  getArtistInfo(artistId: String): Observable<Artist> {
    const headers = new HttpHeaders({
      Authorization: `Bearer ${this.token}`,
    });
    const url = `http://localhost:8080/artist/info/${artistId}`;

    return this._http.get<Artist>(url, { headers });
  }
  getArtistTopTracks(artistId: string): Observable<{ tracks: Track[] }> {
    const headers = new HttpHeaders({
      Authorization: `Bearer ${this.token}`,
    });

    const url = `http://localhost:8080/artist/info/${artistId}/top-tracks`;
    return this._http.get<{ tracks: Track[] }>(url, { headers });
  }
  getAlbumInfoBackend(albumId: string): Observable<Album> {
    const headers = new HttpHeaders({
      Authorization: `Bearer ${this.token}`,
    });

    const url = `http://localhost:8080/album/info/${albumId}`;
    return this._http.get<Album>(url, { headers });
  }

  checkIfUserFollowsAlbum(albumId: string): Observable<boolean> {
    const headers = new HttpHeaders({
      Authorization: `Bearer ${this.token}`,
    });

    const url = `http://localhost:8080/album/following?id=${albumId}`;
    return this._http.get<boolean>(url, { headers });
  }

  getArtistAlbums(artistId: string): Observable<AlbumResponse> {
    const headers = new HttpHeaders({
      Authorization: `Bearer ${this.token}`
    })
    const url = `http://localhost:8080/artist/${artistId}/albums`;
    return this._http.get<AlbumResponse>(url, { headers });
  }
  getPlaylistInfo(playlistId: string): Observable<Playlist>
  {
    const headers = new HttpHeaders({
      Authorization: `Bearer ${this.token}`
    })

    const url = `http://localhost:8080/playlist/info/${playlistId}`;
    return this._http.get<Playlist>(url,{headers});
  }
  checkIfIfollowPlaylist(playlistId:string): Observable<boolean>
  {
    const headers = new HttpHeaders({
      Authorization:`Bearer ${this.token}`
    })
    const url = `http://localhost:8080/playlist/${playlistId}/followers/contains`;
    return this._http.get<boolean>(url,{headers});
  }
  SelectQuery<T>(type: string, id: string): Observable<T> {
    const headers = new HttpHeaders({
      Authorization: `Bearer ${this.token}`,
    });

    const url = `https://api.spotify.com/v1/${type}/${id}`;

    return this._http.get<T>(url, { headers });
  }

}
