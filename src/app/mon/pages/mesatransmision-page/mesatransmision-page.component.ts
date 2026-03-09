import { Component, effect, inject, signal, ViewChild } from '@angular/core';
import { rxResource, toSignal } from '@angular/core/rxjs-interop';

import { Router } from '@angular/router';

import { PaginationService } from '@shared/components/pagination/pagination.service';
import { map } from 'rxjs';
import { MesatransmisionService } from '@mon/services/mesatransmision.service';

import { ProcedureParam } from '@auth/interfaces/_procedure.interface';
import { Drive_mesa_operador_detaleModel } from '@mon/models/drive_mesa_operador_detale.model';
import { Drive_mesa_operador_detaleService } from '@mon/services/drive_mesa_operador_detale.service';
import { CommonModule, NgSwitch } from '@angular/common';
import Swal from 'sweetalert2';


@Component({
  selector: 'app-mesatransmision-page, app-navbar-mon',
  imports: [NgSwitch, CommonModule
  ],
  templateUrl: './mesatransmision-page.component.html',
  styleUrl: './mesatransmision-page.component.css'
})
export class MesatransmisionPageComponent {
  drive_mesa_operador_detaleService = inject(Drive_mesa_operador_detaleService);
  constructor(private router: Router) { }
  // @ViewChild(ToastMensajeComponentComponent) toast!: ToastMensajeComponentComponent;
  paginationService = inject(PaginationService);
  RequisitousuarioPerPage = signal(10);
  isLoading = signal(false);
  procedureParam: ProcedureParam = new ProcedureParam();
  drive_mesa_operador_detaleResource = rxResource({
    request: () => {
      // Aquí pones la lógica para definir qué valores enviar
      this.procedureParam.inicia();
      this.procedureParam.pCampo0 = 'Nidusuario';
      this.procedureParam.pValor0 = localStorage.getItem('idusuario') || '0';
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

  editarMesatransmision(mesatransmision: any) {
    // Navega a sistema/:id
    // console.log(mesatransmision);


    this.router.navigate(['/mon/mesatransmision', mesatransmision.iddrive_mesa_operador_detale]);
  }
  irANuevoMesatransmision(): void {
    this.router.navigate(['/mon/mesatransmision', 0]);
  }

  confirmarTransmision(drive_mesa_operador_detaleModel: any) {
    Swal.fire({
      title: '¿Estás seguro?',
      text: `Codigo mesa ${drive_mesa_operador_detaleModel.codigomesa}`,
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'Sí, confirmar',
      cancelButtonText: 'No, cancelar'
    }).then(result => {
      if (result.isConfirmed) {
        ///
        this.drive_mesa_operador_detaleService.getDrive_mesa_operador_detaleJSONPorId(drive_mesa_operador_detaleModel.iddrive_mesa_operador_detale)
          .subscribe((resp: Drive_mesa_operador_detaleModel) => {
            let drive_mesa_operador_detaleModel: Drive_mesa_operador_detaleModel = new Drive_mesa_operador_detaleModel();
            drive_mesa_operador_detaleModel = resp;
            drive_mesa_operador_detaleModel.idestado = 2;
            this.drive_mesa_operador_detaleService.updDrive_mesa_operador_detale(drive_mesa_operador_detaleModel).subscribe({
              next: () => {
                this.isLoading.set(false);
                // this.toast.mostrar('Registro Actualizado', 'success');

                let timerInterval: number;
                Swal.fire({
                  icon: 'success',
                  title: 'Registro confirmado',
                  html: 'Se realizó el registro con éxito. Cerrando en <b></b> ms.',
                  timer: 1000,
                  timerProgressBar: true,
                  didOpen: () => {
                    const b = Swal.getHtmlContainer()?.querySelector('b');
                    timerInterval = window.setInterval(() => {
                      const timeLeft = Swal.getTimerLeft() ?? 0;
                      if (b) {
                        b.textContent = timeLeft.toString();
                      }
                    }, 100);
                  },
                  willClose: () => {
                    clearInterval(timerInterval);
                  }
                }).then((result) => {
                  if (result.dismiss === Swal.DismissReason.timer) {
                    console.log('Alerta cerrada automáticamente tras el registro.');
                  }
                });
                this.drive_mesa_operador_detaleResource.reload();
              },
              error: (err) => {
                this.router.navigate(['security/mon']);
                console.error('Error al guardar:', err);
                this.isLoading.set(false);
              },
            });
          });
      }
    });
  }

  restablecer(drive_mesa_operador_detaleModel: any) {
    Swal.fire({
      title: '¿Estás seguro de cambiar el estado?',
      text: `Codigo mesa ${drive_mesa_operador_detaleModel.codigomesa}`,
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'Sí, confirmar',
      cancelButtonText: 'No, cancelar'
    }).then(result => {
      if (result.isConfirmed) {
        ///
        this.drive_mesa_operador_detaleService.getDrive_mesa_operador_detaleJSONPorId(drive_mesa_operador_detaleModel.iddrive_mesa_operador_detale)
          .subscribe((resp: Drive_mesa_operador_detaleModel) => {
            let drive_mesa_operador_detaleModel: Drive_mesa_operador_detaleModel = new Drive_mesa_operador_detaleModel();
            drive_mesa_operador_detaleModel = resp;
            drive_mesa_operador_detaleModel.idestado = 1;
            this.drive_mesa_operador_detaleService.updDrive_mesa_operador_detale(drive_mesa_operador_detaleModel).subscribe({
              next: () => {
                this.isLoading.set(false);
                // this.toast.mostrar('Registro Actualizado', 'success');

                let timerInterval: number;
                Swal.fire({
                  icon: 'success',
                  title: 'Registro confirmado',
                  html: 'Se realizó el registro con éxito. Cerrando en <b></b> ms.',
                  timer: 1000,
                  timerProgressBar: true,
                  didOpen: () => {
                    const b = Swal.getHtmlContainer()?.querySelector('b');
                    timerInterval = window.setInterval(() => {
                      const timeLeft = Swal.getTimerLeft() ?? 0;
                      if (b) {
                        b.textContent = timeLeft.toString();
                      }
                    }, 100);
                  },
                  willClose: () => {
                    clearInterval(timerInterval);
                  }
                }).then((result) => {
                  if (result.dismiss === Swal.DismissReason.timer) {
                    console.log('Alerta cerrada automáticamente tras el registro.');
                  }
                });
                this.drive_mesa_operador_detaleResource.reload();
              },
              error: (err) => {
                this.router.navigate(['security/mon']);
                console.error('Error al guardar:', err);
                this.isLoading.set(false);
              },
            });
          });
      }
    });
  }
}