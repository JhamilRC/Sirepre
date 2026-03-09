import { Routes } from '@angular/router';
import { NotAuthenticatedGuard } from '@auth/guards/not-authenticated.guard';

export const routes: Routes = [
  {
    path: 'auth',
    loadChildren: () => import('./auth/auth.routes'),
     canMatch: [
      NotAuthenticatedGuard,
    ],
  },
  {
    path: 'security',
    loadChildren: () => import('./security/security.routes'),
  },
  {
    path: 'mon',
    loadChildren: () => import('./mon/mon.routes'),
  },
  {
    path: 'inf',
    loadChildren: () => import('./inf/inf.routes'),
  },
  {
    path: '',
    loadChildren: () => import('./default-front/default-front.routes')
  },
];
