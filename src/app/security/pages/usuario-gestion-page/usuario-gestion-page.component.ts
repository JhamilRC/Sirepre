import { RolusuarioService } from './../../services/rolusuario.service';
import { CommonModule } from '@angular/common';
import { Component, inject, ViewChild, OnInit, signal } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { rxResource, toSignal } from '@angular/core/rxjs-interop';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { map } from 'rxjs';
import { RolService } from '@seg/services/rol.service';
import { ToastMensajeComponentComponent } from '@seg/components/ToastMensajeComponent/ToastMensajeComponent.component';
import { SvgGuardarComponent } from '@shared/components/svg-guardar/svg-guardar.component';
import { SvgModificarComponent } from "@shared/components/svg-modificar/svg-modificar.component";

import { PersonaService } from '@per/services/persona.service';
import { UsuarioService } from '@seg/services/usuario.service';
import { PersonaModel } from '@per/models/persona.model';
import { UsuarioModel } from '@seg/models/usuario.model';
import { PaginationService } from '@shared/components/pagination/pagination.service';
import { RolusuarioModel } from '@auth/interfaces/rolusuario.interface';
import { FormsModule } from '@angular/forms';
import { ProcedureParam } from '@auth/interfaces/_procedure.interface';


@Component({
  selector: 'usuario-gestion-page',
  standalone: true,
  imports: [
    ReactiveFormsModule,
    CommonModule,
    ToastMensajeComponentComponent,
    SvgGuardarComponent,
    SvgModificarComponent,
    FormsModule

  ],
  templateUrl: './usuario-gestion-page.component.html',
  styleUrl: './usuario-gestion-page.component.css',
})
export class UsuarioGestionPageComponent implements OnInit {
  activatedRoute = inject(ActivatedRoute);


  router = inject(Router);
  fb = inject(FormBuilder);

  //Servicios
  personaService = inject(PersonaService);
  usuarioService = inject(UsuarioService);
  rolusuarioServide = inject(RolusuarioService);
  RolService = inject(RolService);
  @ViewChild(ToastMensajeComponentComponent) toast!: ToastMensajeComponentComponent;

  isLoading = signal(false);







  personaForm = this.fb.group({

    paterno: ['', Validators.required],
    materno: [''],
    nombres: ['', Validators.required],
    docidentidad: ['', Validators.required],
    celular: ['']
  });

  usuarioForm = this.fb.group({

    nombreusuario: ['', Validators.required],
    clave: ['', Validators.required],
    repetirclave: ['', Validators.required],
    estilo: [''],
    idestadousuario: [true]
  });



  personaModel: PersonaModel = new PersonaModel();
  usuarioModel: UsuarioModel = new UsuarioModel();
  paginationService = inject(PaginationService);
  RolPerPage = signal(10);

  selectedRolUsuarioId: number | null = null;

  selectedRoles: {
    idrol: number;
    nombrerol: string;
    idsistema: number;
    nombresistema: string;
  }[] = [];
  ngOnInit() {
    this.rollistaResource.reload(); // se carga 1 sola vez al iniciar el componente
    const idParam = this.activatedRoute.snapshot.paramMap.get('id');
    if (idParam === '0' || idParam === null) {
      this.prepararNuevo();
    } else {
      const idNum = Number(idParam);
      if (!isNaN(idNum) && idNum > 0) {
        this.cargarUsuario(idNum);

      } else {
        this.router.navigate(['security/usuario']);
      }
    }
  }
  prepararNuevo() {
    this.personaForm.reset();
    this.usuarioForm.reset();
    this.personaModel = new PersonaModel(); // limpia el modelo
    this.usuarioModel = new UsuarioModel(); // limpia el modelo
  }

  p: ProcedureParam = new ProcedureParam();


  rollistaResource = rxResource({
    request: () => ({
      page: (this.paginationService.currentPage() ?? 1) - 1,
      limit: this.RolPerPage,
    }),

    loader: ({ request }) =>
      this.RolService
        .selRol(this.p)
        .pipe(
          map(resp => resp.info.item)
        ),
  });

  cargarUsuario(id: number) {
    this.usuarioModel.idusuario = id;
    this.usuarioService.getUsuario(this.usuarioModel).subscribe((resp) => {
      const datos = resp.info.item[0];
      // Aquí deberías traer también los datos de persona si querés mostrarlos
      this.usuarioForm.patchValue({
        nombreusuario: datos.nombreusuario ?? '',
        estilo: datos.estilo ?? ''
      });
      this.usuarioModel = datos;
      this.personaModel.idpersona = datos.idpersona;

    });
  }

  //esto controla el evento al seleccionar los roles
  onRolCheckboxChange(event: Event, rol: any) {
    const checkbox = event.target as HTMLInputElement;
    if (checkbox.checked) {
      this.selectedRoles.push(rol.idrol);
    } else {
      this.selectedRoles = this.selectedRoles.filter(id => id !== rol.idrol);
    }
  }

  async onSubmit() {
    this.personaForm.markAllAsTouched();
    this.usuarioForm.markAllAsTouched();

    if (!this.personaForm.valid || !this.usuarioForm.valid) return;

    this.isLoading.set(true);

    const personaData: PersonaModel = {
      ...this.personaModel,
      ...(this.personaForm.value as any)
    };

    this.personaService.addPersona(personaData).subscribe({
      next: (respPersona) => {
        const personaInsertada = respPersona.info.item[0];
        const idpersona = personaInsertada.idpersona;

        const usuarioData: UsuarioModel = {
          ...this.usuarioModel,
          ...(this.usuarioForm.value as any),
          idpersona
        };

        this.usuarioService.addUsuario(usuarioData).subscribe({
          next: (respUsuario) => {
            const usuarioInsertado = respUsuario.info.item[0];
            const idusuario = usuarioInsertado.idusuario;

            // Después de guardar usuario, guardamos los roles seleccionados
            this.guardarRolesUsuario(idusuario);

            this.isLoading.set(false);
            this.toast.mostrar('Usuario guardado con éxito', 'success');
            this.router.navigate(['security/usuario']);
          },
          error: (err) => {
            this.isLoading.set(false);
            console.error('Error al guardar usuario:', err);
          }
        });
      },
      error: (err) => {
        this.isLoading.set(false);
        console.error('Error al guardar persona:', err);
      }
    });
  }

  agregarRolUsuario() {
    const rolSeleccionado = this.rollistaResource.value()?.find(
      rol => rol.idrol === this.selectedRolUsuarioId
    );

    if (!rolSeleccionado) return;

    const yaExiste = this.selectedRoles.some(r => r.idrol === rolSeleccionado.idrol);
    if (yaExiste) {
      this.toast.mostrar('Ya se agregó este rol', 'info');
      return;
    }

    this.selectedRoles.push({
      idrol: rolSeleccionado.idrol,
      nombrerol: rolSeleccionado.nombrerol,
      idsistema: rolSeleccionado.idsistema,
      nombresistema: rolSeleccionado.nombresistema
    });

    // Reset combo
    this.selectedRolUsuarioId = null;
  }

  quitarRol(idrol: number) {
    this.selectedRoles = this.selectedRoles.filter(r => r.idrol !== idrol);
  }
  guardarRolesUsuario(idusuario: number) {
    for (const rol of this.selectedRoles) {
      const rolusuarioModel: RolusuarioModel = {
        idrolusuario: 0,
        idusuario,
        idrol: rol.idrol, // <--- aquí accedemos al campo del objeto
        idestadorolusuario: 1,
        idtiporolusuario: 0,
        idusuariocreacion: 0,
        fechabaja: null
      };

      this.rolusuarioServide.addRolusuario(rolusuarioModel).subscribe({
        next: resp => {
          console.log('Rol asignado correctamente:', resp);
        },
        error: err => {
          console.error('Error al asignar rol:', err);
          this.toast.mostrar('Error al asignar un rol', 'error');
        }
      });
    }
  }

  cancelar() {
    this.router.navigate(['security/usuario']);
  }
}
