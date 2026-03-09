
import { Component, effect, inject, signal } from '@angular/core';
import { rxResource, toSignal } from '@angular/core/rxjs-interop';

import { SistemaService } from '@seg/services/sistema.service';
import { Router } from '@angular/router';

import { PaginationService } from '@shared/components/pagination/pagination.service';
import { map } from 'rxjs';
import { SvgModificarComponent } from '@shared/components/svg-modificar/svg-modificar.component';
import { ProcedureParam } from '@auth/interfaces/_procedure.interface';


@Component({
  selector: 'sistema-page',
  imports: [SvgModificarComponent],
  templateUrl: './sistema-page.component.html',
  styleUrl: './sistema-page.component.css'
})
export class SistemaPageComponent {
  sistemaService = inject(SistemaService);
  constructor(private router: Router) { }
  paginationService = inject(PaginationService);
  sistemaPerPage = signal(10);
  p: ProcedureParam = new ProcedureParam();
  sistemalistaResource = rxResource({
    request: () => ({
      page: (this.paginationService.currentPage() ?? 1) - 1,
      limit: this.sistemaPerPage(),
    }),

    loader: ({ request }) =>
      this.sistemaService
        .selSistema(this.p)
        .pipe(
          map(resp => resp.info.item)
        ),
  });

  editarSistema(sistema: any) {
    // Navega a sistema/:id
    this.router.navigate(['/security/sistema', sistema.idsistema]);
  }
  irANuevoSistema(): void {
    this.router.navigate(['/security/sistema', 0]);
  }
}
