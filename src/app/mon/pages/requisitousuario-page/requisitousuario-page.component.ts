import { RequisitousuarioService } from '@mon/services/requisitousuario.service';
import { Component, effect, inject, OnInit, signal, ViewChild } from '@angular/core';
import { rxResource, toSignal } from '@angular/core/rxjs-interop';

import { Router } from '@angular/router';

import { PaginationService } from '@shared/components/pagination/pagination.service';
import { map } from 'rxjs';
import { SvgModificarComponent } from '@shared/components/svg-modificar/svg-modificar.component';


import { ProcedureParam } from '@auth/interfaces/_procedure.interface';
import { RequisitousuariosItemResponse } from '@mon/interfaces/requisitousuario.interface';
import { RequisitoModel } from '@mon/models/requisito.model';
import { RequisitousuarioModel } from '@mon/models/requisitousuario.model';
import { ToastMensajeComponentComponent } from '@seg/components/ToastMensajeComponent/ToastMensajeComponent.component';

import { SweetAlert2Module } from '@sweetalert2/ngx-sweetalert2';
import Swal from 'sweetalert2';
import { CommonModule, NgSwitch } from '@angular/common';
import { AuthService } from '@auth/services/authService.service';

@Component({
  selector: 'app-requisitousuario-page',
  imports: [NgSwitch, CommonModule
    , ToastMensajeComponentComponent, SweetAlert2Module
  ],
  templateUrl: './requisitousuario-page.component.html',
  styleUrl: './requisitousuario-page.component.css'
})
export class RequisitousuarioPageComponent {

  requisitousuarioService = inject(RequisitousuarioService);
  constructor(private router: Router, authService: AuthService) {
    if (authService.getRol() === 'adm') {
      this.router.navigateByUrl('/mon/reporte');
    }
  }
  @ViewChild(ToastMensajeComponentComponent) toast!: ToastMensajeComponentComponent;
  paginationService = inject(PaginationService);
  RequisitousuarioPerPage = signal(10);
  isLoading = signal(false);
  procedureParam: ProcedureParam = new ProcedureParam();
  requisitousuariolistaResource = rxResource({
    request: () => {
      // Aquí pones la lógica para definir qué valores enviar
      this.procedureParam.inicia();
      this.procedureParam.pCampo0 = 'Nidusuario';
      this.procedureParam.pValor0 = localStorage.getItem('idusuario') || '0';
      this.procedureParam.pCampo1 = 'Oidrequisitousuario';
      this.procedureParam.pValor1 = 'asc';
      console.log('aqui');
      console.log(this.procedureParam);

      return {
        page: (this.paginationService.currentPage() ?? 1) - 1,
        limit: this.RequisitousuarioPerPage,
      };
    },
    loader: () =>
      this.requisitousuarioService
        .selRequisitousuario(this.procedureParam)
        .pipe(map(resp => resp.info.item)),
  });

  confirmarRequisitousuario(requisitousuario: any) {
    Swal.fire({
      title: '¿Estás seguro?',
      text: `confirmar requisito: ${requisitousuario.nombrerequisito}`,
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'Sí, confirmar',
      cancelButtonText: 'No, cancelar'
    }).then(result => {
      if (result.isConfirmed) {
        ///
        this.requisitousuarioService.getRequisitousuarioJSONPorId(requisitousuario.idrequisitousuario)
          .subscribe((resp: RequisitousuarioModel) => {
            let requisitousuarioModel: RequisitousuarioModel = new RequisitousuarioModel();
            requisitousuarioModel = resp;
            requisitousuarioModel.idestado = 2;
            this.requisitousuarioService.updRequisitousuario(requisitousuarioModel).subscribe({
              next: () => {
                this.isLoading.set(false);
                this.toast.mostrar('Registro Actualizado', 'success');
                this.requisitousuariolistaResource.reload();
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
  irANuevoRequisitousuario(): void {
    this.router.navigate(['/mon/requisitousuario', 0]);
  }
}
