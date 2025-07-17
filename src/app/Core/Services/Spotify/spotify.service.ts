//Token
//1. AUTORIZAR: login.component.ts
//2. Token : spotify.service.ts
//3. Recoger Observable: spotify-callback.component.ts
import { map } from 'rxjs/operators';
import { Inject, Injectable, PLATFORM_ID } from '@angular/core';

//Imports especificos para realizar la tarea de recoger el TOKEN
import { HttpClient, HttpParams, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { isPlatformBrowser } from '@angular/common';
import { AlbumResponse, Track } from '../../../Shared/Models/tracks';
import { TracksResponse } from '../../../Shared/Models/track-response';

@Injectable({
  providedIn: 'root'
})
export class SpotifyService {
  
  private readonly API_URL = 'http://localhost:8080/browse/search';

  //0. Datos y Credeciales, Obtener en DashBoard de Spotify Developers
  clientId: string = '76015d073195471d9659c8692e581274';
  url: string = 'https://accounts.spotify.com/api/token'
  redirectURL: string = 'http://127.0.0.1:4200/Callback'
  token!: string | null;
  //1. Encabezado de la petición : 
  headers = new HttpHeaders({ 'Content-Type': 'application/x-www-form-urlencoded' })

  //2. Traigo en el constructor todos los metodos HttpClient
  constructor(@Inject(PLATFORM_ID) private platformId: Object, private _http: HttpClient) {
    if (isPlatformBrowser(this.platformId)) {
      this.token = localStorage.getItem('Auth_Token');
    }
  }
  //3. Realizar la petición Get para traer los datos
  getData(code: string, codeVerifier: string): Observable<any> {
    //3.1 Lo que llevará el cuerpo de la petición
    const body = new HttpParams()
      .set('code', code)
      .set('redirect_uri', this.redirectURL)
      .set('grant_type', 'authorization_code')
      .set('client_id', this.clientId)
      .set('code_verifier', codeVerifier)
    //Devuelvo como observable lo recogido mediante una petición POST
    return this._http.post<any>(this.url, body, { headers: this.headers })
  }

  setToken(token: string) {
    this.token = token;
    localStorage.setItem('Auth_Token', (token))
  }
  getQuery(query: string, type: string, limit: number): Observable<any> {
    if (!this.token) {
      throw new Error('Token de autenticación no encontrado en localStorage.');
    }

    const headers = new HttpHeaders({
      Authorization: `Bearer ${this.token}`
    });

    const params = {
      q: query,
      type: type
    };

    return this._http.get(this.API_URL, { headers, params });
  }
  //Auto busqueda
  getQueryMe(): Observable<any> {
    if (!this.token) {
      throw new Error('Token de autenticación no encontrado en localStorage.');
    }
    const headers = new HttpHeaders({
      Authorization: `Bearer ${this.token}`
    });
    const url = `http://localhost:8080/me/profile`;

    return this._http.get(url, { headers });
  }

  getTop50GlobalTracks(): Observable<TracksResponse> {
    if (!this.token) throw new Error('Token no encontrado');

    const headers = new HttpHeaders({
      Authorization: `Bearer ${this.token}`,
    });

    // Playlist de demostración (EDM Hits)
    const playlistId = '3cEYpjA9oz9GiPac4AsH4n';
    const url = `https://api.spotify.com/v1/playlists/${playlistId}/tracks?limit=7`;

    return this._http.get<TracksResponse>(url, { headers });
  }
  getFavoriteSongIds(): Observable<string[]> {
    return this._http.get<Track[]>('/api/favorites').pipe(map((tracks) => tracks.map((track) => track.id))
    );
  }
  getNewReleases(): Observable<AlbumResponse> {
    if (!this.token) {
      throw new Error('Token de autenticación no encontrado en localStorage.');
    }

    const headers = new HttpHeaders({
      Authorization: `Bearer ${this.token}`,
    });
    //https://api.spotify.com/v1/browse/new-releases?limit=10
    return this._http.get<AlbumResponse>('http://localhost:8080/browse/new-releases', { headers });
  }

  CheckToken() {
    if (!this.token) {
      throw new Error('Token de autenticación no encontrado en localStorage.');
      return false;
    }
    else {
      return true;
    }
  }
  registrarInicioSesion(): Observable<any> {
  if (!this.token) {
    throw new Error('Token no encontrado');
  }

  const headers = new HttpHeaders({
    'Authorization': `Bearer ${this.token}`
  });

  return this._http.post('http://localhost:8080/api/sesiones', null, { headers });
}

  // 🚀 NUEVO: Getter para saber si estamos logueados
  isLoggedIn(): boolean {
    return !!this.token;
  }

  // 🚀 NUEVO: Método logout
  logout() {
    this.token = null;
    localStorage.removeItem('Auth_Token');
  }

}
