
import { Component, effect, inject, signal } from '@angular/core';
import { rxResource, toSignal } from '@angular/core/rxjs-interop';
import { RolService } from '@seg/services/rol.service';
import { Router } from '@angular/router';

import { PaginationService } from '@shared/components/pagination/pagination.service';
import { map } from 'rxjs';
import { SvgModificarComponent } from '@shared/components/svg-modificar/svg-modificar.component';
import { ProcedureParam } from '@auth/interfaces/_procedure.interface';
import { SistemaService } from '@seg/services/sistema.service';
import { FormsModule,ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-rol-page',
  standalone: true,
  imports: [SvgModificarComponent,ReactiveFormsModule,FormsModule],
  templateUrl: './rol-page.component.html',
  styleUrl: './rol-page.component.css'
})
export class RolPageComponent {
  RolService = inject(RolService);
  SisServie = inject(SistemaService);
  constructor(private router: Router) { }



  selectedSistemaId: number | null = null;
  paginationService = inject(PaginationService);
  RolPerPage = signal(10);
  p: ProcedureParam = new ProcedureParam();

  rollistaResource = rxResource({
    request: () => ({
      page: (this.paginationService.currentPage() ?? 1) - 1,
      limit: this.RolPerPage,
    }),
    loader: ({ request }) =>
      this.RolService.selRol(this.p)
        .pipe(
          map(resp => resp.info.item)    // <— aquí resp es SistemasResponse
        ),
  });
  sistemalistaResource = rxResource({
    request: () => ({
      page: (this.paginationService.currentPage() ?? 1) - 1,
      limit: this.RolPerPage,
    }),
    loader: ({ request }) =>
      this.SisServie.selSistema(this.p)
        .pipe(
          map(resp => resp.info.item)    // <— aquí resp es SistemasResponse
        ),
  });


  editarRol(rol: any) {
    // Navega a sistema/:id
    this.router.navigate(['/security/rol', rol.idrol]);
  }
  irANuevoRol(): void {
    this.router.navigate(['/security/rol', 0]);
  }
}
