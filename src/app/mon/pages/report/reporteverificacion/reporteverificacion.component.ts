
import { Component, effect, inject, OnInit, Signal, signal } from '@angular/core';
import { rxResource, toSignal } from '@angular/core/rxjs-interop';

import { Router } from '@angular/router';

import { PaginationService } from '@shared/components/pagination/pagination.service';
import { map } from 'rxjs';
import { SvgModificarComponent } from '@shared/components/svg-modificar/svg-modificar.component';
import { ProcedureParam } from '@auth/interfaces/_procedure.interface';
import { Drive_mesa_operador_detaleService } from '@mon/services/drive_mesa_operador_detale.service';
import { Drive_mesa_operador_detaleModel } from '@mon/models/drive_mesa_operador_detale.model';
import { CommonModule } from '@angular/common';
import { Clasificador_estadoModel } from '@seg/models/clasificador_estado.model';

import { RequisitoService } from '@mon/services/requisito.service';
import { RequisitoModel } from '@mon/models/requisito.model';
import { DonutChartComponentPageComponent } from "../donut-chart.component-page/donut-chart.component-page.component";
import { NgApexchartsModule } from 'ng-apexcharts';




@Component({
  selector: 'app-Reporteverificacion',
  standalone: true,
  imports: [CommonModule,NgApexchartsModule, DonutChartComponentPageComponent],
  templateUrl: './Reporteverificacion.component.html',
  styleUrl: './Reporteverificacion.component.css'

})
export class ReporteverificacionComponent implements OnInit {
  RolService = inject(Drive_mesa_operador_detaleService);
  constructor(private router: Router) { }


  // servicio & recurso
  driveService = inject(Drive_mesa_operador_detaleService);
  requisitoService = inject(RequisitoService);
  procedureParam = new ProcedureParam();
  tipo: string = 'S';
  expandedItemId: number | null = null;
  drive_mesa_operador_detaleModel = new Drive_mesa_operador_detaleModel();
  driveResource = rxResource({
    request: () => {
      this.procedureParam.inicia();
      this.procedureParam.pCampo0 = 'Nidusuario';
      this.procedureParam.pValor0 = localStorage.getItem('idusuario') || '0';
      this.procedureParam.pCampo1 = 'Ocodigomesa';
      this.procedureParam.pValor1 = 'asc';
      return {};
    },
    loader: () =>
      this.driveService
        .papDrive_mesa_operador_detale(
          this.drive_mesa_operador_detaleModel,
          this.tipo,
          'mon_pap_drive_mesa_operador_detale_requisito'
        )
        .pipe(map(resp => {
          this.actualizarResumen(resp);
          return resp;
        }))
  });


  detalle(item: any) {
    // Navega a sistema/:id
    //console.log(item);
    // this.router.navigate(['/mon/reporteporoperadordetalle', item.idusuario]);
    this.expandedItemId =
      this.expandedItemId === item.idusuario ? null : item.idusuario;
  }
  procedure: ProcedureParam = new ProcedureParam();
  ngOnInit() {

    this.driveService.papDrive_mesa_operador_detale(
      this.drive_mesa_operador_detaleModel,
      'C',
      'mon_pap_drive_mesa_operador_detale'
    )
      .subscribe(list => {

        this.estados = list;
        this.procedureParam.inicia();
        this.requisitoService.selRequisito(
          this.procedureParam
        ).subscribe(listrequisito => {
          this.requisitoModel = listrequisito.info.item;
        })
      });
  }

  requisitoModel: RequisitoModel[] = [];
  estados: Clasificador_estadoModel[] = [];
  selectedEstado = signal('');
  // El método que se dispara cuando cambia la signal
  onEstadoChange(id: number) {
    console.log('Estado seleccionado:', id);
    this.driveResource.reload();
  }
  filtroNoReporto = false;
  onCheckNoReporto(event: Event) {
    const input = event.target as HTMLInputElement;
    this.filtroNoReporto = input.checked;


    this.driveResource.reload();
  }
  onSelectRequisito(event: Event) {
    const select = event.target as HTMLSelectElement;
    this.drive_mesa_operador_detaleModel.idestado = parseInt(select.value);
    // this.drive_mesa_operador_detaleModel.repeticion =this.filtroNoReporto;
    this.driveResource.reload();
  }
  onSelectEstado(event: Event) {
    const select = event.target as HTMLSelectElement;
    this.drive_mesa_operador_detaleModel.ci = select.value;
    this.driveResource.reload();
  }


  getBadgeClass(idestado: any): string {
    const estado = +idestado; // convertimos a número
    if (estado === 2) return 'badge badge-success';
    if (estado === 1) return 'badge badge-warning';
    return 'badge badge-error';
  }


  getBadgeText(idestado: any): string {
    const estado = +idestado;
    if (estado === 2) return 'SI';
    if (estado === 1) return 'NO';
    return 'N/A';
  }


  // 🔹 Totales para los "stat"
  totalConfirmados = 0;
  totalPendientes = 0;
  totalErrores = 0;
 // 🔹 Calcular totales dinámicamente
 actualizarResumen(data: any[]) {
  if (!Array.isArray(data)) return;
  this.totalConfirmados = data.filter(x => +x.idestado === 2).length;
  this.totalPendientes = data.filter(x => +x.idestado === 1).length;

}



get porcentajeConfirmados(): number {
  const total = this.totalConfirmados + this.totalPendientes;
  return total > 0 ? Math.round((this.totalConfirmados / total) * 100) : 0;
}

get porcentajePendientes(): number {
  const total = this.totalConfirmados + this.totalPendientes;
  return total > 0 ? 100 - this.porcentajeConfirmados : 0;
}
}
