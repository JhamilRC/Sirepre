
import { Component, effect, inject, signal } from '@angular/core';
import { rxResource, toSignal } from '@angular/core/rxjs-interop';

import { InformeseguimientoService } from '@inf/services/informeseguimiento.service';
import { Router } from '@angular/router';

import { PaginationService } from '@shared/components/pagination/pagination.service';
import { map, pipe } from 'rxjs';
import { SvgModificarComponent } from '@shared/components/svg-modificar/svg-modificar.component';
import { ProcedureParam } from '@auth/interfaces/_procedure.interface';


@Component({
  selector: 'informeseguimiento-page',
  imports: [SvgModificarComponent],
  templateUrl: './informeseguimiento-page.component.html',
  styleUrl: './informeseguimiento-page.component.css'
})
export class InformeseguimientoPageComponent {
  informeseguimientoService = inject(InformeseguimientoService);
  constructor(private router: Router) { }

  paginationService = inject(PaginationService);
  informeseguimientoPerPage = signal(10);


  p: ProcedureParam = new ProcedureParam();

  informeseguimientolistaResource = rxResource({

    request: () => {
      this.p.inicia(),
      this.p.pCampo0 = 'Nidusuario';
      this.p.pValor0 = localStorage.getItem('idusuario') || '0';
      this.p.pCampo1 = 'Oidinformeseguimiento';
      this.p.pValor1 = 'asc';
      return {
      page: (this.paginationService.currentPage() ?? 1) - 1,
      limit: this.informeseguimientoPerPage(),
      };
    },
    loader: () =>

      this.informeseguimientoService.selInformeseguimiento(this.p)
        .pipe(
          map(resp => resp.info.item)
        ),
  });







  editarInformeseguimiento(informeseguimiento: any) {
    // Navega a informeseguimiento/:id

    this.router.navigate(['/inf/informeseguimientodetalle', informeseguimiento.idinformeseguimiento]);
  }

  irANuevoInformeseguimiento(): void {
    this.router.navigate(['/inf/informeseguimientodetalle', 0]);
  }
  mostrarModalImprimir = false;
  informeSeleccionado: any = null;
  imprimirInformeseguimiento(informeseguimiento: any) {
    // En lugar de navegar, abrimos la modal
    this.informeSeleccionado = informeseguimiento;
    this.mostrarModalImprimir = true;
  }

  cerrarModalImprimir() {
    this.mostrarModalImprimir = false;
  }

  confirmarImpresion() {
    // Cierra la modal
    this.mostrarModalImprimir = false;

    // Aquí haces la acción real (abrir reporte, imprimir, etc.)
    const id = this.informeSeleccionado?.idinformeseguimiento;
    const url = `#/inf/informeseguimientoreporte/${id}`;
    window.open(url, '', 'width=800,height=600,left=100,top=100,toolbar=no');
  }
}
