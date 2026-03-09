import { Routes } from "@angular/router";
import { LoginPageComponent } from "./pages/login-page/login-page.component";
import { AuthLayoutComponent } from "./layout/auth-layout/auth-layout.component";
import { RegisterPageComponent } from "./pages/register-page/register-page.component";
import { SistemaRolUsuarioPageComponent } from "./pages/sistema-rol-usuario-page/sistema-rol-usuario-page.component";

export const authRoutes: Routes = [
  {
    path: '',
    component: AuthLayoutComponent,
    children: [
      {
        path: 'login',
        component: LoginPageComponent
      },
      {
        path: 'register',
        component: RegisterPageComponent
      },
      {
        path: 'rolusuario',
        component: SistemaRolUsuarioPageComponent
      },
      {
        path: '**',
        redirectTo: 'login',
      },
    ]
  }
];

export default authRoutes;
