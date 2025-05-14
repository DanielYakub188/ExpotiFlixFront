//Recoger Observable
//1. AUTORIZAR: login.component.ts
//2. Token : spotify.service.ts
//3. Recoger Observable: spotify-callback.component.ts

import { Component,OnInit } from '@angular/core';

//Imports especificos de router y el servicio de acceso a token (spotify.service.ts)
import { Router } from '@angular/router';
import { SpotifyService } from '../spotify.service';

@Component({
  selector: 'app-spotify-callback',
  standalone: true,
  imports: [],
  templateUrl: './spotify-callback.component.html',
  styleUrl: './spotify-callback.component.scss'
})
export class SpotifyCallbackComponent {
  constructor(private accessTokenService: SpotifyService, private _router: Router){}
  ngOnInit()
  {
    //Autorización del estado
    const previousState = localStorage.getItem('auth-state');
    const previousCodeVerifier = localStorage.getItem('code-verifier');

    //Recojo el parametro de la URL
    const returnedData = new URLSearchParams(window.location.search);
    const returnedState = returnedData.get('state')
    const returnedCode = returnedData.get('code')

    console.log(previousState)
    console.log(previousCodeVerifier)

    console.log(returnedData)
    console.log(returnedState)
    console.log(returnedCode)
    //Condicion 1
    if
    (
      returnedState &&
      returnedCode &&
      previousState &&
      previousCodeVerifier
    )
    { //Condicion 2
      if(returnedState != previousState)
        {
          //If state mismatch, dejas de intentar autenticar
          this._router.navigate(['']);
        }
      else {
        this.accessTokenService.getData(returnedCode,previousCodeVerifier)
        .subscribe({
          next: result=>{
            console.log(result)
            localStorage.setItem('auth_object',JSON.stringify(result)) //Devuelvo el objeto como un JSON
            localStorage.setItem('Auth_Token',JSON.stringify(result.access_token)) //Guardo mi propio token
            localStorage.setItem('Refresh_Token',JSON.stringify(result.refresh_token)) 
            console.log(localStorage.getItem('Auth_Token'))
          },//Fin Nexxt
          complete: () =>{

            console.log('Hecho')
            this._router.navigate(['']);  //Al completar redirecciona a home
          }//Fin Complete
        })//Fin Subscribe
      }
    }
    else{
      //Si falla la primera condicion, entonces redirecciona a home.
      this._router.navigate(['']);
    }
  }
}
