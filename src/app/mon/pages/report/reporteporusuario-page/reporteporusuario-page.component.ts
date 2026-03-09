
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
import { MesatransmisionVerPageComponent } from '@mon/pages/report/mesatransmision-ver-page/mesatransmision-ver-page.component';


@Component({
  selector: 'app-reporteporusuario-page',
  imports: [CommonModule,MesatransmisionVerPageComponent],
  templateUrl: './reporteporusuario-page.component.html',
  styleUrl: './reporteporusuario-page.component.css'

})
export class ReporteporusuarioPageComponent implements OnInit {
  RolService = inject(Drive_mesa_operador_detaleService);
  constructor(private router: Router) { }


  // servicio & recurso
  driveService = inject(Drive_mesa_operador_detaleService);
  procedureParam = new ProcedureParam();
  tipo: string = 'O';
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
          'mon_pap_drive_mesa_operador_detale'
        )
        .pipe(map(resp => {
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

        this.estados = list
      });
  }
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

    console.log('Estado seleccionado:', this.filtroNoReporto);
    if (this.filtroNoReporto)
      this.tipo = 'A';
    else
      this.tipo = 'O';
    this.driveResource.reload();
  }

  onSelectEstado(event: Event) {
    const select = event.target as HTMLSelectElement;
    const value = select.value.toString();
    this.selectedEstado.set(value);
    console.log('Estado seleccionado:', value);
    this.drive_mesa_operador_detaleModel.ci = select.value;
    console.log(this.drive_mesa_operador_detaleModel);
    this.tipo = 'O';
    this.driveResource.reload();
  }
}
