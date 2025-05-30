//Autorizar
//1. AUTORIZAR: login.component.ts
//2. Token : spotify.service.ts
//3. Recoger Observable: spotify-callback.component.ts
import { Component } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { FormsModule, ReactiveFormsModule,Validators,FormGroup,FormControl} from '@angular/forms';
import { MatIconModule } from '@angular/material/icon';


import * as shajs from 'sha.js';  //Importamos las librerias para realizar el cifrado y
import { HttpParams } from '@angular/common/http';

//Funcion para generar un String aleatorio
function randomString (length: number) {
  const chars = '0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ'
  var result = ''
  for (var i = length; i > 0; --i)
    result += chars[Math.floor(Math.random() * chars.length)]
  return result
}
//Fin Funcion generar String

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [MatCardModule, 
    MatFormFieldModule,
    MatIconModule,
    MatInputModule, 
    MatButtonModule,
    FormsModule,
    ReactiveFormsModule,
    ],
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss'
})
export class LoginComponent {

  //Variables de la APP de Spotify developer
  IdDeCliente:string = '76015d073195471d9659c8692e581274';
  UrlDeRedireccion:string='http://127.0.0.1:4200/Callback';



 onAuthClick()
 {
  //En este archivo, realizaré la autorización, 
  //luego mas adelante en spotify.service.ts recogeré el token

  //Para hacer esto seguiré el siguiente tutorial:
  //Codigo del tutorial Daniel mccdannsayles https://danielmccannsayles.medium.com/angular-tutorial-spotify-oauth2-authorization-code-flow-with-pkce-bbe9ecc3680a
  const generated_state: string = randomString(16)
  const codeVerifier: string = randomString(128)  //Estado generado y verificador del codigo

  var codeVerifierHash = shajs.default('sha256')
  .update(codeVerifier)
  .digest()
  .toString('base64')

  const codeChallenge = codeVerifierHash
  .replace(/=+$/, '')
  .replace(/\+/g, '-')
  .replace(/\//g, '_')

  localStorage.setItem('auth-state', generated_state)
  localStorage.setItem('code-verifier', codeVerifier)

  //Authorization Link    
  const baseURL: string = 'https://accounts.spotify.com/authorize?'
  const paramObject = {
  response_type: 'code',
  //TODO: replace this w/ your client_id from the spotify developer page  
  client_id: this.IdDeCliente,
  scope: 'user-read-private user-read-email playlist-read-private playlist-read-collaborative user-top-read user-follow-read user-library-read ',
  redirect_uri: this.UrlDeRedireccion, 
  state: generated_state,
  code_challenge: codeChallenge,
  code_challenge_method: 'S256'
  }
  const paramString = new HttpParams({ fromObject: paramObject }).toString()
  const authLink = baseURL + paramString
  
  console.log(paramString);
  console.log(baseURL);
  console.log(authLink);  //Veo el resultado por consola.
  window.location.href = authLink

}

}
