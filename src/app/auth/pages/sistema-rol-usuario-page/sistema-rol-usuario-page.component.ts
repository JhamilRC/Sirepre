import { rxResource } from '@angular/core/rxjs-interop';

import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '@auth/services/authService.service';
import { RolService } from '@auth/services/rol.service';
import { PaginationService } from '@shared/components/pagination/pagination.service';
import { CardRolComponent } from '@auth/components/card-rol/card-rol.component';
import { PaginationComponent } from '@shared/components/pagination/pagination.component';

@Component({
  selector: 'app-sistema-rol-usuario-page',
  imports: [ ],
  templateUrl: './sistema-rol-usuario-page.component.html',
  styleUrl: './sistema-rol-usuario-page.component.css'
})
export class SistemaRolUsuarioPageComponent {
  fb = inject(FormBuilder);
  hasError = signal(false);
  isPosting = signal(false);
  router = inject(Router);

  authService = inject(AuthService);

  rolService = inject(RolService);
  paginationService = inject(PaginationService);

  // rolsResource = rxResource({
  //   request: () => ({ page: this.paginationService.currentPage() - 1 }),
  //   loader: ({ request }) => {
  //     return this.rolService.getRol({
  //       offset: request.page * 9,
  //     });
  //   },
  // });
}

