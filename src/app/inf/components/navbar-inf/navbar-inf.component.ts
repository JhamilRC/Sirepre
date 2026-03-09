import { Component, inject } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { AuthService } from '@auth/services/authService.service';

@Component({
  selector: 'app-navbar-inf',
  standalone: true,
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './navbar-inf.component.html',
  styleUrl: './navbar-inf.component.css'
})
export class NavbarInfComponent {
  authService = inject(AuthService);
  // constructor(){
  //   console.log('rol');
  //   console.log(this.authService.getRol());
  // }
}
