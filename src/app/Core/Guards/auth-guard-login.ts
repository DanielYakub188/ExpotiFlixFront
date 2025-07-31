import { inject } from '@angular/core';
import { CanActivateFn } from '@angular/router';
import { Router } from '@angular/router';

export const authGuardLoginGuard: CanActivateFn = (route, state) => {

  const router = inject(Router);
  const token = localStorage.getItem('Auth_Token');

  if (token)
  {
    //Si tiene token significa que ya está autenticado
    return router.parseUrl('/Home');
  }

  return true;
};
