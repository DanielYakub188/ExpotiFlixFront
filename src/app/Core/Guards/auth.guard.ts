import { CanActivateFn,Router} from '@angular/router';
import { inject, Injectable } from '@angular/core';
import { SpotifyService } from '../Services/Spotify/spotify.service';
export const authGuard: CanActivateFn = (route, state) => {
  const router = inject(Router);
  const spotifyService = inject(SpotifyService);
  const token  = localStorage.getItem('Auth_Token');

  if(!token)
    {
      return router.parseUrl('/Login');   
    }
  

  return true;
};