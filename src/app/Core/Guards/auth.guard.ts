import { CanActivateFn,Router} from '@angular/router';
import { Injectable } from '@angular/core';
import { Inject } from '@angular/core';
import { SpotifyService } from '../Services/Spotify/spotify.service';
export const authGuard: CanActivateFn = (route, state) => {
  const router = Inject(Router);
  const spotifyService = Inject(SpotifyService);
  const token  = localStorage.getItem('Auth_Token');

  if(!token)
    {
      router.navigate(['/Login']);
      return false;   
    }


  return true;
};
