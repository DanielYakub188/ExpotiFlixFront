import { Injectable } from '@angular/core';
import { HttpHeaders } from '@angular/common/http';
import { HttpClient } from '@angular/common/http';

import { SpotifyArtistsResponse, Artist,Image } from '../../../../../Shared/Models/artists';
import { Track } from '../../../../../Shared/Models/tracks';
import { TracksResponse } from '../../../../../Shared/Models/track-response';
import { SpotifyService } from '../../../Spotify/spotify.service';
@Injectable({
  providedIn: 'root'
})
export class GetTopUserFavoritesService {

constructor(private _http: HttpClient, private spotifyService:SpotifyService) { }

  private token = this.spotifyService.token

  getTopUserFavoritesArtists()
  { 
    if (!this.token) {
      throw new Error('Token de autenticación no encontrado en localStorage.');
    } 

    const headers = new HttpHeaders({
      Authorization: `Bearer ${this.token}`,
    });

    return this._http.get<SpotifyArtistsResponse>(`http://localhost:8080/me/top/artists`, { headers });
  }
  
  getTopUserFavoriteTracks()
  { 
    if (!this.token) {
      throw new Error('Token de autenticación no encontrado en localStorage.');
    } 

    const headers = new HttpHeaders({
      Authorization: `Bearer ${this.token}`,
    });

    return this._http.get<TracksResponse>(`http://localhost:8080/me/top/tracks`, { headers });
  }
}
