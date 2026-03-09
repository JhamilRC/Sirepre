import { Component, inject, OnInit, ViewChild, signal } from '@angular/core';
import { FormBuilder, Validators, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';

import { ToastMensajeComponentComponent } from '@seg/components/ToastMensajeComponent/ToastMensajeComponent.component';
import { SvgGuardarComponent } from '@shared/components/svg-guardar/svg-guardar.component';
import { SvgModificarComponent } from '@shared/components/svg-modificar/svg-modificar.component';

import { RolService } from '@seg/services/rol.service';
import { RolModel } from '@seg/models/rol.model';


import { SistemaService } from '@seg/services/sistema.service';
import { SistemaModel } from '@seg/models/sistema.model';
import { ProcedureParam } from '@auth/interfaces/_procedure.interface';


@Component({
  selector: 'app-rol-gestion-page',
  standalone: true,
  imports: [
    ReactiveFormsModule,
    CommonModule,
    ToastMensajeComponentComponent,
    SvgGuardarComponent,
    SvgModificarComponent
  ],
  templateUrl: './rol-gestion-page.component.html',
  styleUrl: './rol-gestion-page.component.css',
})
export class RolGestionPageComponent implements OnInit {

  fb = inject(FormBuilder);
  router = inject(Router);
  route = inject(ActivatedRoute);
  rolService = inject(RolService);

  @ViewChild(ToastMensajeComponentComponent) toast!: ToastMensajeComponentComponent;
  isLoading = signal(false);


  // cargado de lista de sistemas
  sistemaService = inject(SistemaService);
  listaSistemas: SistemaModel[] = [];



  rolModel: RolModel = new RolModel();
  rolForm = this.fb.group({
    nombrerol: ['', Validators.required],
    idsistema: [null as number | null, Validators.required]
  });

  ngOnInit(): void {
    const idParam = this.route.snapshot.paramMap.get('id');

    if (idParam === '0' || idParam === null) {
      this.prepararNuevo();
      this.cargarSistemas();
    } else {
      const idNum = Number(idParam);
      if (!isNaN(idNum) && idNum > 0) {
        this.cargarRol(idNum);
        this.cargarSistemas();
      } else {
        this.router.navigate(['security/rol']);
      }
    }
  }
  prepararNuevo() {
    this.rolForm.reset();
  }

  cargarRol(id: number) {
    this.rolModel.idrol = id;
    this.rolService.getRol(this.rolModel).subscribe((resp) => {
      const datos = resp.info.item[0];

      this.rolForm.patchValue({

        nombrerol: datos.nombrerol,
        idsistema: datos.idsistema
      });

      this.rolModel = datos;
    });
  }
  cargarSistemas() {
    const p:ProcedureParam = new ProcedureParam();
    this.sistemaService.selSistema(p).subscribe({
      next: (resp) => {
        this.listaSistemas = resp.info.item; // según tu estructura
      },
      error: (err) => {
        console.error('Error al cargar sistemas:', err);
        this.toast.mostrar('No se pudo cargar la lista de sistemas', 'error');
      },
    });
  }

  onSubmit() {
    this.rolForm.markAllAsTouched();
    if (!this.rolForm.valid) return;

    this.isLoading.set(true);

    const formValue = this.rolForm.value;

    const rolModelLike: RolModel = {
      ...this.rolModel,
      ...(formValue as any),
    };

    const isNuevo = !rolModelLike.idrol || rolModelLike.idrol === 0;

    const guardar$ = isNuevo
      ? this.rolService.addRol(rolModelLike)
      : this.rolService.updRol(rolModelLike);

    guardar$.subscribe({
      next: () => {
        this.isLoading.set(false);
        this.router.navigate(['security/rol']);
        this.toast.mostrar(
          isNuevo ? 'Rol guardado con éxito' : 'Rol actualizado con éxito',
          'success'
        );
      },
      error: (err) => {
        console.error('Error al guardar:', err);
        this.toast.mostrar('Error al guardar el rol', 'error');
        this.isLoading.set(false);
      },
    });
  }
}
