import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class SpotifyService {

//Datos y Credeciales, Obtener en DashBoard de Spotify Developers
public credenciales = 
{
  clientId: '76015d073195471d9659c8692e581274', 
  clientSecret: 'b41c1d527c1c409595a9cd8e1d1c7d89',
  accessToken: ''   //Se tiene que renovar cada cierto tiempo
}

//Agarrar las credenciales de usuario
public poolURLS = 
{
  authorize: '',
  refreshAccessToken: 'https://accounts.spotify.com/api/token'
}


constructor(private _http: HttpClient) 
{

}

}
