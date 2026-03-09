import { Routes } from "@angular/router";
import { IsAdminGuard } from "@auth/guards/is-admin.guard";
import { InfLayoutComponent } from "./inf-layout/inf-layout.component";
import { InformeseguimientoPageComponent } from "./pages/informeseguimiento-page/informeseguimiento-page.component";
import { InformeseguimientoReportePageComponent } from "./pages/informeseguimiento-reporte-page/informeseguimiento-reporte-page.component";
import { InformeseguimientoDetallePageComponent } from "./pages/informeseguimiento-detalle-page/informeseguimiento-detalle-page.component";

export const infRoutes: Routes = [
  {
    path: '',
    component: InfLayoutComponent,
    canMatch: [IsAdminGuard],
    children: [     
      {
        path: 'informeseguimiento',
        component: InformeseguimientoPageComponent
      },
      {
        path: 'informeseguimientodetalle/:id',
        component: InformeseguimientoDetallePageComponent
      },
      {
        path: 'informeseguimientoreporte/:id',
        component: InformeseguimientoReportePageComponent
      },
      {
        path: '**',
        redirectTo: 'informeseguimiento',
      },
    ]
  }
];

export default infRoutes;
