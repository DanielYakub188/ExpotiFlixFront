import { Injectable } from '@angular/core';
import { SpotifyService } from '../../../Spotify/spotify.service';
import { HttpClient } from '@angular/common/http';
import { HttpHeaders } from '@angular/common/http';
import { Album, AlbumResponse, Track } from '../../../../../Shared/Models/tracks';
import { Artist } from '../../../../../Shared/Models/artists';
import { Observable } from 'rxjs';
import { Playlist } from '../../../../../Shared/Models/myplaylist-response';
import { environment } from '../../../../../../environments/environment';
@Injectable({
  providedIn: 'root'
})
export class GetSelectAlbumArtistTrackService {

  constructor(private spotifyService: SpotifyService, private _http: HttpClient) { }
  private token = this.spotifyService.token;
  private baseUrl = environment.baseApiUrl
  
  getArtistInfo(artistId: String): Observable<Artist> {

    const url = `${this.baseUrl}/artist/info/${artistId}`;

    return this._http.get<Artist>(url);
  }
  getArtistTopTracks(artistId: string): Observable<{ tracks: Track[] }> {
    
    const url = `${this.baseUrl}/artist/info/${artistId}/top-tracks`;
    return this._http.get<{ tracks: Track[] }>(url);
  }
  getAlbumInfoBackend(albumId: string): Observable<Album> {

    const url = `${this.baseUrl}/album/info/${albumId}`;
    return this._http.get<Album>(url);
  }

  checkIfUserFollowsAlbum(albumId: string): Observable<boolean> {
   
    const url = `${this.baseUrl}/album/following?id=${albumId}`;
    return this._http.get<boolean>(url);
  }

  getArtistAlbums(artistId: string): Observable<AlbumResponse> {

    const url = `${this.baseUrl}/artist/${artistId}/albums`;
    return this._http.get<AlbumResponse>(url);
  }
  getPlaylistInfo(playlistId: string): Observable<Playlist>
  {
    const url = `${this.baseUrl}/playlist/info/${playlistId}`;
    return this._http.get<Playlist>(url);
  }
  checkIfIfollowPlaylist(playlistId:string): Observable<boolean>
  {
    
    const url = `${this.baseUrl}/playlist/${playlistId}/followers/contains`;
    return this._http.get<boolean>(url);
  }
  selectQuery<T>(type: string, id: string): Observable<T> {

    const url = `https://api.spotify.com/v1/${type}/${id}`;

    return this._http.get<T>(url);
  }

}
