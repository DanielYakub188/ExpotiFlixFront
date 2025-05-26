//Token
//1. AUTORIZAR: login.component.ts
//2. Token : spotify.service.ts
//3. Recoger Observable: spotify-callback.component.ts
import { Injectable } from '@angular/core';

//Imports especificos para realizar la tarea de recoger el TOKEN
import { HttpClient, HttpParams, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class SpotifyService {

  //0. Datos y Credeciales, Obtener en DashBoard de Spotify Developers
  clientId:string = '76015d073195471d9659c8692e581274';
  url:string = 'https://accounts.spotify.com/api/token'
  redirectURL:string = 'http://127.0.0.1:4200/Callback'
  token:string = ''
  //1. Encabezado de la petición : 
  headers = new HttpHeaders({ 'Content-Type': 'application/x-www-form-urlencoded' })

  //2. Traigo en el constructor todos los metodos HttpClient
  constructor(private _http: HttpClient) { }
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
  //Buscar cualquier cosa
  getQuery(query: string, type: string, limit: number): Observable<any> {
    let token = localStorage.getItem('Auth_Token');

    if (!token) {
      throw new Error('Token de autenticación no encontrado en localStorage.');
    }

    token = token.replace(/^"|"$/g, '');

    const headers = new HttpHeaders({
      Authorization: `Bearer ${token}`
    });

    const url = `https://api.spotify.com/v1/search?q=${encodeURIComponent(query)}&type=${type}&limit=${limit}`;

    return this._http.get(url, { headers });
  }
  //Auto busqueda
  getQueryMe(): Observable<any> {
    let token = localStorage.getItem('Auth_Token');

    if (!token) {
      throw new Error('Token de autenticación no encontrado en localStorage.');
    }

    token = token.replace(/^"|"$/g, '');

    const headers = new HttpHeaders({
      Authorization: `Bearer ${token}`
    });
    const url = `https://api.spotify.com/v1/me`;

    return this._http.get(url, { headers });
  }
  
  getTop50GlobalTracks():Observable<any> {
    const token = localStorage.getItem('Auth_Token')?.replace(/^"|"$/g, '');

    if (!token) throw new Error('Token no encontrado');

    const headers = new HttpHeaders({
      Authorization: `Bearer ${token}`,
    });

    // Playlist de demostración (EDM Hits)
    const playlistId = '3cEYpjA9oz9GiPac4AsH4n';
    const url = `https://api.spotify.com/v1/playlists/${playlistId}/tracks?limit=7`;

    return this._http.get(url, { headers });
  }
  getNewReleases():Observable<any> {
    let token = localStorage.getItem('Auth_Token');

    if (!token) {
      throw new Error('Token de autenticación no encontrado en localStorage.');
    }

    token = token.replace(/^"|"$/g, '');
    const headers = new HttpHeaders({
      Authorization: `Bearer ${token}`,
    });

    return this._http.get('https://api.spotify.com/v1/browse/new-releases?limit=10', { headers });
  }
  CheckToken() 
  {
    let token = localStorage.getItem('Auth_Token');
    if (!token) {
      throw new Error('Token de autenticación no encontrado en localStorage.');
      return false;
    }
    else {return true;}
  }

}
