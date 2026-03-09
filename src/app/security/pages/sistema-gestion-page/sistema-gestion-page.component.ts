import { Component, inject, input, OnInit, signal, ViewChild } from '@angular/core';
import { rxResource } from '@angular/core/rxjs-interop';
import { ActivatedRoute, Router } from '@angular/router';
import { CommonModule } from '@angular/common';


import { map } from 'rxjs';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { SistemaService } from '@seg/services/sistema.service';
import { SistemaModel } from '@seg/models/sistema.model';
import { ToastMensajeComponentComponent } from '@seg/components/ToastMensajeComponent/ToastMensajeComponent.component';
import { SvgGuardarComponent } from '@shared/components/svg-guardar/svg-guardar.component';
import { SvgModificarComponent } from "@shared/components/svg-modificar/svg-modificar.component";

@Component({
  selector: 'app-sistema-gestion-page',
  imports: [
    ReactiveFormsModule,
    CommonModule,
    ToastMensajeComponentComponent,
    SvgGuardarComponent,
    SvgModificarComponent
  ],
  templateUrl: './sistema-gestion-page.component.html',
  styleUrl: './sistema-gestion-page.component.css'
})
export class SistemaGestionPageComponent implements OnInit {
  activatedRoute = inject(ActivatedRoute);
  sistemaService = inject(SistemaService);
  @ViewChild(ToastMensajeComponentComponent) toast!: ToastMensajeComponentComponent;
  isLoading = signal(false);
  router = inject(Router);
  fb = inject(FormBuilder);
  sistemaModel: SistemaModel = new SistemaModel();
  id!: number;
  sistemaForm = this.fb.group({
    nombresistema: ['', Validators.required],
    ipserver: ['', Validators.required],
    hostnameserver: ['', Validators.required],
    url: ['', Validators.required],
    imagen: [""],
    detalle: ['', Validators.required],

  });

  sistemaResource = rxResource({
    loader: ({ request }) =>
      this.sistemaService
        .getSistema(this.sistemaModel)
        .pipe(map(resp => resp.info.item)),
  });



  ngOnInit() {
    const idParam = this.activatedRoute.snapshot.paramMap.get('id');

    if (idParam === '0' || idParam === null) {
      this.prepararNuevo();
    } else {
      const idNum = Number(idParam);
      if (!isNaN(idNum) && idNum > 0) {
        this.cargarSistema(idNum);
      } else {
        this.router.navigate(['security/sistema']);
      }
    }
  }

  prepararNuevo() {
    this.sistemaForm.reset();
  }

  cargarSistema(id: number) {
    this.sistemaModel.idsistema = id;

    this.sistemaService.getSistema(this.sistemaModel).subscribe((resp) => {
      const datos = resp.info.item[0];

      this.sistemaForm.patchValue({
        nombresistema: datos.nombresistema,
        ipserver: datos.ipserver,
        hostnameserver: datos.hostnameserver,
        url: datos.url,
        imagen: datos.imagen,
        detalle: datos.detalle,

      });

      this.sistemaModel = datos;
    });
  }

  async onSubmit() {
    this.sistemaForm.markAllAsTouched();

    if (!this.sistemaForm.valid) return;

    this.isLoading.set(true);

    const formValue = this.sistemaForm.value;

    const sistemaModelLike: SistemaModel = {
      ...this.sistemaModel,
      ...(formValue as any),
    };

    const isNuevo = !sistemaModelLike.idsistema || sistemaModelLike.idsistema === 0;

    const guardar$ = isNuevo
      ? this.sistemaService.addSistema(sistemaModelLike)
      : this.sistemaService.updSistema(sistemaModelLike);

    guardar$.subscribe({
      next: () => {
        this.isLoading.set(false);

        if (isNuevo) {
          this.router.navigate(['securi ty/sistema']);
          this.toast.mostrar('Sistema Guardado Con éxito', 'success');
        } else {
          this.router.navigate(['security/sistema']);
          this.toast.mostrar('Sistema Actualizado Con éxito', 'success');
        }
      },
      error: (err) => {
        this.router.navigate(['security/sistema']);
        console.error('Error al guardar:', err);
        this.isLoading.set(false);
      },
    });
  }

}
