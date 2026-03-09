import { Routes } from "@angular/router";
import { DefaultFrontLayoutComponent } from "./layout/default-front-layout/default-front-layout.component";
import { InicioPageComponent } from "./pages/inicio-page/inicio-page.component";
import { AcercaDePageComponent } from "./pages/acerca-de-page/acerca-de-page.component";


export const defaultFrontRoutes: Routes = [
  {
    path: '',
    component: DefaultFrontLayoutComponent,
    children: [
      {
        path: 'inicio',
        component: InicioPageComponent
      },
      {
        path: 'acercade',
        component: AcercaDePageComponent
      },
      {
        path: '**',
        component: InicioPageComponent
      },
    ]
  }
];

export default defaultFrontRoutes;
