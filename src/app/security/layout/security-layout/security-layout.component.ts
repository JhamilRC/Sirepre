
import { Component, computed, inject } from '@angular/core';
import { ActivatedRoute, Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { AuthService } from '@auth/services/authService.service';
import { NavbarMonComponent } from '@mon/components/navbar-mon/navbar-mon.component';

@Component({
  selector: 'app-security-layout',
  imports: [NavbarMonComponent,RouterOutlet],
  templateUrl: './security-layout.component.html',

})
export class SecurityLayoutComponent {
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
