import { Component, inject } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { AuthService } from '@auth/services/authService.service';

@Component({
  selector: 'app-front-navbar',
  imports: [RouterLink],
  templateUrl: './front-navbar.component.html',
  styleUrl: './front-navbar.component.css'
})
export class FrontNavbarComponent {
  authService = inject(AuthService);
}
