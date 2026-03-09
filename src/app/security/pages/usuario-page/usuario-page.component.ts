import { UsuarioService } from '@seg/services/usuario.service';
import { Component, effect, inject, signal } from '@angular/core';
import { SvgModificarComponent } from '@shared/components/svg-modificar/svg-modificar.component';
import { rxResource, toSignal } from '@angular/core/rxjs-interop';


import { Router } from '@angular/router';

import { PaginationService } from '@shared/components/pagination/pagination.service';
import { map } from 'rxjs';
import { ProcedureParam } from '@auth/interfaces/_procedure.interface';

@Component({
  selector: 'usuario-page',
  imports: [SvgModificarComponent],
  templateUrl: './usuario-page.component.html',
  styleUrl: './usuario-page.component.css'
})
export class UsuarioPageComponent {
  UsuarioService = inject(UsuarioService);
  constructor(private router: Router) { }
  paginationService = inject(PaginationService);
  usuarioPerPage = signal(10);
  p: ProcedureParam = new ProcedureParam();
  usuarioListaResource = rxResource({
    request: () => ({
      page: (this.paginationService.currentPage() ?? 1) - 1,
      limit: this.usuarioPerPage(),
    }),
    loader: ({ request }) =>
      this.UsuarioService
        .selUsuario(this.p)
        .pipe(
          map(resp => resp.info.item)
        ),
  });
  editarUsuario(usuario: any) {
    // / Navega a Usuario/:id
    this.router.navigate(['/security/usuario', usuario.idusuario]);
  }
  irANuevoUsuario(): void {
    this, this.router.navigate(['/security/usuario',0]);
  }
}
