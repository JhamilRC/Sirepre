import { Component, effect, inject,Input, OnInit, signal, ViewChild } from '@angular/core';
import { rxResource, toSignal } from '@angular/core/rxjs-interop';

import { ActivatedRoute, Router } from '@angular/router';

import { PaginationService } from '@shared/components/pagination/pagination.service';
import { map } from 'rxjs';
import { MesatransmisionService } from '@mon/services/mesatransmision.service';

import { ProcedureParam } from '@auth/interfaces/_procedure.interface';
import { Drive_mesa_operador_detaleModel } from '@mon/models/drive_mesa_operador_detale.model';
import { Drive_mesa_operador_detaleService } from '@mon/services/drive_mesa_operador_detale.service';
import { CommonModule, NgSwitch } from '@angular/common';
import Swal from 'sweetalert2';


@Component({
  selector: 'app-mesatransmision-ver-page',
  imports: [NgSwitch, CommonModule
  ],
  templateUrl: './mesatransmision-ver-page.component.html',
  styleUrl: './mesatransmision-ver-page.component.css'
})
export class MesatransmisionVerPageComponent implements OnInit {

  drive_mesa_operador_detaleService = inject(Drive_mesa_operador_detaleService);
  MesatransmisionService = inject(MesatransmisionService);
  constructor(private router: Router) { }
  // @ViewChild(ToastMensajeComponentComponent) toast!: ToastMensajeComponentComponent;
  paginationService = inject(PaginationService);
  RequisitousuarioPerPage = signal(10);
  idusuario = signal(0);
  @Input() idusuarioInput?: number; // 👈 Nuevo input

  isLoading = signal(false);
  activatedRoute = inject(ActivatedRoute);
  ngOnInit() {
    // Supongamos que this.mesatransmisionModel ya está instanciado o traído del servicio
    const idParam = parseInt(this.activatedRoute.snapshot.paramMap.get('id') || '0');
    this.idusuario.set(idParam);

    const idFromRoute = parseInt(this.activatedRoute.snapshot.paramMap.get('id') || '0');
    const idFinal = this.idusuarioInput ?? idFromRoute;

    this.idusuario.set(idFinal);
  }
  procedureParam: ProcedureParam = new ProcedureParam();
  drive_mesa_operador_detaleResource = rxResource({
    request: () => {
      // Aquí pones la lógica para definir qué valores enviar
      this.procedureParam.inicia();
      this.procedureParam.pCampo0 = 'Nidusuario';
      this.procedureParam.pValor0 = this.idusuario().toString();
      this.procedureParam.pCampo1 = 'Ocodigomesa';
      this.procedureParam.pValor1 = 'asc';

      return {
        page: (this.paginationService.currentPage() ?? 1) - 1,
        limit: this.RequisitousuarioPerPage,
      };
    },
    loader: () =>
      this.drive_mesa_operador_detaleService.selDrive_mesa_operador_detale(this.procedureParam)
        .pipe(map(resp => resp.info.item)),
  });
  procedure: ProcedureParam = new ProcedureParam();
  verincidencia(mesatransmision: string) {
    console.log(mesatransmision.substring(0, 6));// list.info.item;
    this.procedure.inicia();
    this.procedure.pCampo0 = 'Ncodigo_mesa';
    this.procedure.pValor0 = mesatransmision.substring(0, 6);
    this.MesatransmisionService.selMesatransmision(this.procedure)
      .subscribe(list => {
        console.log(list);// list.info.item;
        Swal.fire({
          title: "<strong>Incidencia mencionada</strong>",
          icon: "info",
          html: `
    ${list.info.item[0].observaciones}
  `,
          showCloseButton: true,
          showCancelButton: false,
          focusConfirm: false,
          confirmButtonText: `
    <i class="fa fa-thumbs-up"></i> OK
  `,
          confirmButtonAriaLabel: "Thumbs up, great!",

        });

      });
  }

}
