import { Injectable } from '@angular/core';
import { SpotifyService } from '../../../Spotify/spotify.service';
import { HttpClient } from '@angular/common/http';
import { HttpHeaders } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class GetUserFollowedPlaylistService {

constructor(private spotifyService: SpotifyService, private _http : HttpClient) { }
  //https://api.spotify.com/v1/users/smedjan/playlists

}
