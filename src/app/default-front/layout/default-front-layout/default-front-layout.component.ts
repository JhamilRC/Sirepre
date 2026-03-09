import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { FrontNavbarComponent } from '../../components/front-navbar/front-navbar.component';

@Component({
  selector: 'app-default-front-layout',
  imports: [RouterOutlet,FrontNavbarComponent],
  templateUrl: './default-front-layout.component.html',
  styleUrl: './default-front-layout.component.css'
})
export class DefaultFrontLayoutComponent {

}
