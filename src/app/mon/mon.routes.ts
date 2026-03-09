import { Routes } from "@angular/router";
import { IsAdminGuard } from "@auth/guards/is-admin.guard";
import { MonLayoutComponent } from "./mon-layout/mon-layout.component";
import { MesatransmisionPageComponent } from "./pages/mesatransmision-page/mesatransmision-page.component";
import { MesatransmisiongestionPageComponent } from "./pages/mesatransmisiongestion-page/mesatransmisiongestion-page.component";
import { RequisitousuarioPageComponent } from "./pages/requisitousuario-page/requisitousuario-page.component";
import { ReportetransmisionPageComponent } from "./pages/report/reportetransmision-page/reportetransmision-page.component";
import { ReportetransmisionGraficoComponent } from "./pages/report/reportetransmision-grafico/reportetransmision-grafico.component";
import { ReporteporusuarioPageComponent } from "./pages/report/reporteporusuario-page/reporteporusuario-page.component";
import { MesatransmisionVerPageComponent } from "./pages/report/mesatransmision-ver-page/mesatransmision-ver-page.component";
import { ReporteverificacionComponent } from "./pages/report/reporteverificacion/reporteverificacion.component";
import { ActualizarcontraComponent } from "./pages/actualizarcontra/actualizarcontra.component";

export const securityRoutes: Routes = [
  {
    path: '',
    component: MonLayoutComponent,
    canMatch: [IsAdminGuard],
    children: [
      {
        path: 'checklist',
        component: RequisitousuarioPageComponent
      },
      {
        path: 'mesas',
        component: MesatransmisionPageComponent
      },
      {
        path: 'actualizarcontra',
        component: ActualizarcontraComponent
      },
      {
        path: 'mesatransmision/:id',
        component: MesatransmisiongestionPageComponent
      },
      {
        path: 'reporte',
        component: ReportetransmisionGraficoComponent
      },
      {
        path: 'reporteporoperador',
        component: ReporteporusuarioPageComponent
      },
      {
        path: 'reporteporoperadordetalle/:id',
        component: MesatransmisionVerPageComponent
      },
      {
        path: 'reporteporoperadordetalle/:id',
        component: MesatransmisionVerPageComponent
      },
      {
        path: 'reporteverificacion',
        component: ReporteverificacionComponent
      }
      ,
      {
        path: '**',
        redirectTo: 'checklist',
      },
    ]
  }
];

export default securityRoutes;
