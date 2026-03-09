import { Routes } from "@angular/router";
import { SecurityLayoutComponent } from "./layout/security-layout/security-layout.component";
import { SistemaPageComponent } from "./pages/sistema-page/sistema-page.component";
import { RolPageComponent } from "./pages/rol-page/rol-page.component";
import { UsuarioPageComponent } from "./pages/usuario-page/usuario-page.component";
import { IsAdminGuard } from "@auth/guards/is-admin.guard";
import { SistemaGestionPageComponent } from "./pages/sistema-gestion-page/sistema-gestion-page.component";
import { RolGestionPageComponent } from "./pages/rol-gestion-page/rol-gestion-page.component";
import { UsuarioGestionPageComponent } from "./pages/usuario-gestion-page/usuario-gestion-page.component";

export const securityRoutes: Routes = [
  {
    path: '',
    component: SecurityLayoutComponent,
    canMatch: [IsAdminGuard],
    children: [
      {
        path: 'sistema',
        component: SistemaPageComponent
      },
      {
        path: 'sistema/:id',
        component: SistemaGestionPageComponent
      },

      {
        path: 'rol',
        component: RolPageComponent
      },
      {
        path: 'rol/:id',
        component:RolGestionPageComponent
      },

      {
        path: 'usuario',
        component: UsuarioPageComponent
      },
      {
        path: 'usuario/:id',
        component:UsuarioGestionPageComponent
      },
      {
        path: '**',
        redirectTo: 'sistemas',
      },
    ]
  }
];

export default securityRoutes;
