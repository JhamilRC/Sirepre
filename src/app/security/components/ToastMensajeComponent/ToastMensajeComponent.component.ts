import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';

@Component({
  selector: 'toast-mensaje-component',
  standalone: true,
  imports: [
    CommonModule,
  ],
  templateUrl: './ToastMensajeComponent.component.html',
  styleUrl: './ToastMensajeComponent.component.css',
})
export class ToastMensajeComponentComponent {

  @Input() mensaje: string = '';
  @Input() tipo: 'success' | 'error' | 'info' | 'warning' = 'success'; // 👈 Se agregó 'warning'
  visible = false;

  mostrar(mensaje: string, tipo: 'success' | 'error' | 'info' | 'warning' = 'info') { // 👈 también acá
    this.mensaje = mensaje;
    this.tipo = tipo;
    this.visible = true;

    setTimeout(() => {
      this.visible = false;
    }, 3000); // se oculta después de 3 segundos
  }
}
