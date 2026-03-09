import { Component, inject } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { AuthService } from '@auth/services/authService.service';

@Component({
  selector: 'app-navbar-mon',
  standalone: true,
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './navbar-mon.component.html',
  styleUrl: './navbar-mon.component.css'
})
export class NavbarMonComponent {
  authService = inject(AuthService);
  // constructor(){
  //   console.log('rol');
  //   console.log(this.authService.getRol());
  // }
}
