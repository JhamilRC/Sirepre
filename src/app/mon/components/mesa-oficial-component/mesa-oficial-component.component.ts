import { Component, computed, effect, inject, input, Input, OnChanges, OnInit, signal, SimpleChanges } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Mesa_oficialService } from '../../services/mesa_oficial.service';
import { Mesa_oficialModel } from '../../models/mesa_oficial.model';
import { Mesa_oficialsItemResponse } from '@mon/interfaces/mesa_oficial.interface';
import { Router } from '@angular/router';
import { take } from 'rxjs';

@Component({
  selector: 'app-mesa-oficial-component',
  imports: [
    ReactiveFormsModule,
  ],
  templateUrl: './mesa-oficial-component.component.html',
  styleUrl: './mesa-oficial-component.component.css'
})
export class MesaOficialComponentComponent {
  // 1) Inyectas tu servicio (sin constructor)
  private mesaService = inject(Mesa_oficialService);

  // 2) Señal interna para el ID
  private mesaId = signal<number>(0);

  // 3) Señal que contendrá el modelo
  mesa = signal<Mesa_oficialModel | null>(null);

  // 4) Setter para el @Input: cada vez que Angular ponga codigomesa, actualizas la signal
  @Input() set codigomesa(value: number) {
    this.mesaId.set(value);
  }

  // 5) Effect: se vuelve a ejecutar siempre que cambie mesaId()
  private _ = effect(() => {
    const id = this.mesaId();
    
    if (!id) {
      this.mesa.set(null);
      return;
    }
    this.mesaService.getMesa_oficialJSONPorId(id)
      .pipe(take(1))
      .subscribe({
        next: model => this.mesa.set(model),
        error: () => this.mesa.set(null)
      });
  });
}