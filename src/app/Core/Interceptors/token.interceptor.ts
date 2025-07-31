import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';

import { HttpInterceptor, HttpRequest, HttpHandlerFn, HttpHeaders, HttpEvent } from '@angular/common/http';
import { Observable } from 'rxjs';

export const tokenInterceptor: HttpInterceptorFn = (
  req: HttpRequest<any>,
  next: HttpHandlerFn
): Observable<HttpEvent<any>> => {  //Para cualquier tipo de peticion
  const token = localStorage.getItem('Auth_Token'); 

  // Sólo añadir el token si existe y si la URL es del backend local
  if (token && req.url.startsWith('http://localhost:8080')) { //La cual tenga localhost
    const authReq = req.clone({
      setHeaders: {
        Authorization: `Bearer ${token}`
      }
    });
    return next(authReq);
  }

  // Si no, continuar sin modificar
  return next(req);
};
