import { Component, inject } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { AuthService } from '@auth/services/authService.service';

@Component({
  selector: 'app-navbar-security',
  imports: [RouterLink,RouterLinkActive],
  templateUrl: './navbar-security.component.html',
  styleUrl: './navbar-security.component.css'
})
export class NavbarSecurityComponent {
 authService = inject(AuthService);
}
