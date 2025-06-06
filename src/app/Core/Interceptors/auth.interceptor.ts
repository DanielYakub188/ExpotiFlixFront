// auth.interceptor.ts
import { inject } from '@angular/core';
import { HttpInterceptorFn } from '@angular/common/http';
import { SpotifyService } from '../Services/Spotify/spotify.service';
import { Router } from '@angular/router';
import { HttpErrorResponse, HttpRequest, HttpHandlerFn, HttpEvent } from '@angular/common/http';
import { catchError } from 'rxjs/operators';
import { Observable, throwError } from 'rxjs';

export const AuthInterceptor: HttpInterceptorFn = (req: HttpRequest<any>, next: HttpHandlerFn): Observable<HttpEvent<any>> => {
  const spotifyService = inject(SpotifyService);
  const router = inject(Router);

  return next(req).pipe(
    catchError((error: HttpErrorResponse) => {

      if (error.status === 401) {
        console.warn('Token expirado o inválido. Cerrando sesión y redirigiendo...');

        spotifyService.logout();
        router.navigate(['/Login']);
      } else if (error.status === 429) {
        console.warn('Demasiadas peticiones. Intenta más tarde.');
      } else if (error.status === 403) {
        console.warn('No tienes permiso para realizar esta acción.');
      }

      return throwError(() => error);
    })
  );
};
