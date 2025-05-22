import { Injectable } from '@angular/core';
import { HttpHeaders } from '@angular/common/http';
import { HttpClient } from '@angular/common/http';
@Injectable({
  providedIn: 'root'
})
export class GetTopUserFavoritesService {

constructor(private _http: HttpClient) { }

  private token = localStorage.getItem('Auth_Token')?.replace(/^"|"$/g, '');

  getTopUserFavoritesArtists()
  { 
    if (!this.token) {
      throw new Error('Token de autenticación no encontrado en localStorage.');
    } 

    const headers = new HttpHeaders({
      Authorization: `Bearer ${this.token}`,
    });

    return this._http.get(`https://api.spotify.com/v1/me/top/artists`, { headers });
  }

}
