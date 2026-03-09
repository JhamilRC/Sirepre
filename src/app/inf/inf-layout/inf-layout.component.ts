
import { Component, computed, inject } from '@angular/core';
import { ActivatedRoute, Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { AuthService } from '@auth/services/authService.service';
import { NavbarInfComponent } from '../components/navbar-inf/navbar-inf.component';


@Component({
  selector: 'app-inf-layout',
  imports: [RouterOutlet,NavbarInfComponent],
  templateUrl: './inf-layout.component.html',

})
export class InfLayoutComponent {
  // Inyectamos Router y ActivatedRoute con el nuevo API de `inject()`
  private router = inject(Router);
  private route  = inject(ActivatedRoute);

  // Tu servicio de autenticación
  authService = inject(AuthService);

  // Un signal que expone el usuario
  user = computed(() => this.authService.user());

  // Método de salida que pide confirmación, hace logout y navega “un nivel arriba”
  salir() {
    if (!confirm('¿Estás seguro de que quieres cerrar sesión?')) {
      return;
    }
    this.authService.logout();
    this.router.navigate(['../'], { relativeTo: this.route });
  }
}
