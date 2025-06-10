import { Injectable } from '@angular/core';
import { SpotifyService } from '../../../Spotify/spotify.service';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class UnfollowServiceService {

  constructor(private spotifyService: SpotifyService, private http: HttpClient) { }

  unfollow(type: 'albums' | 'artist' | 'playlists' | 'user', ids: string[]): Observable<void> {
    if (!this.spotifyService.token) {
      throw new Error('Token de autenticación no encontrado.');
    }

    const headers = new HttpHeaders({
      Authorization: `Bearer ${this.spotifyService.token}`,
      'Content-Type': 'application/json',
    });

    let url = '';

    // Separar la lógica para las playlists
    if (type === 'playlists') {
      url = `https://api.spotify.com/v1/playlists/${ids[0]}/followers`;  // Aquí se usa directamente la URL de la playlist
    }
    // Para albums y otros tipos
    else if (type === 'albums') {
      url = `https://api.spotify.com/v1/me/following?type=album`;  // Sigue usando el prefijo /me para albums
    }
    // Para artistas o usuarios
    else if (type === 'artist' || type === 'user') {
      url = `https://api.spotify.com/v1/me/following?type=${type}`;
    } else {
      throw new Error(`Tipo '${type}' no soportado para unfollow.`);
    }

    // Hacer DELETE para "dejar de seguir"
    return this.http.delete<void>(url, { headers, body: { ids } });
  }
}
