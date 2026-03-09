// import { AuthService } from './../services/authService.service';
// import { inject } from '@angular/core';
// import { CanMatchFn, Route, Router, UrlSegment } from '@angular/router';
// import { firstValueFrom } from 'rxjs';

// export const IsAdminGuard: CanMatchFn = async (
//   route: Route,
//   segments: UrlSegment[]
// ) => {
//   const authService = inject(AuthService);
//   await firstValueFrom(authService.checkStatus());

//   return authService.isAdmin();
// };


import { inject } from '@angular/core';
import {
  CanMatchFn,
  Route,
  UrlSegment,
  Router,
  UrlTree
} from '@angular/router';
import { firstValueFrom } from 'rxjs';
import { AuthService } from '../services/authService.service';

export const IsAdminGuard: CanMatchFn = async (
  route: Route,
  segments: UrlSegment[]
): Promise<boolean | UrlTree> => {
  const authService = inject(AuthService);
  const router = inject(Router);

  // Esperamos a que authService actualice su estado
  await firstValueFrom(authService.checkStatus());

  // Si es admin (y por tanto asume también autenticado), dejamos pasar
  if (authService.isAdmin()) {
    return true;
  }

  // Si no pasa, calculamos la URL “padre” y devolvemos un UrlTree para redirigir
  const currentUrl = router.url;
  // e.g. "/security/usuario" → parent = "/security"
  const parentUrl =
    currentUrl.substring(0, currentUrl.lastIndexOf('/')) ||
    '/';

  return router.parseUrl(parentUrl);
};
