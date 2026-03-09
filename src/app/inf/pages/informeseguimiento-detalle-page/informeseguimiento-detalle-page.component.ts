import { Clasificador_estadoModel } from './../../../security/models/clasificador_estado.model';
import { Clasificador_estadoService } from '@seg/services/clasificador_estado.service';
import { InformeseguimientodetalleModel } from './../../models/informeseguimientodetalle.model';
import { InformeseguimientoService } from './../../services/informeseguimiento.service';
import { ActivatedRoute } from '@angular/router';
import { Component, inject, input, OnInit, signal, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { InformeseguimientodetalleService } from '@inf/services/informeseguimientodetalle.service';
import { InformeseguimientoModel } from '@inf/models/informeseguimiento.model';
import { ProcedureParam } from '@auth/interfaces/_procedure.interface';


import { ToastMensajeComponentComponent } from '@seg/components/ToastMensajeComponent/ToastMensajeComponent.component';
import { UsuarioModel } from '@seg/models/usuario.model';
import { UsuarioService } from '@seg/services/usuario.service';
//Inicializar componentes
@Component({
  selector: 'app-informeseguimientodetalle-page',
  standalone: true,
  imports: [CommonModule, FormsModule, ReactiveFormsModule, ToastMensajeComponentComponent],
  templateUrl: './informeseguimiento-detalle-page.component.html',
})

export class InformeseguimientoDetallePageComponent {

  activatedRoute = inject(ActivatedRoute);
  InformeseguimientoService = inject(InformeseguimientoService)
  Informeseguimientodetall = inject(InformeseguimientodetalleService)
  informeseguimienoModel = new InformeseguimientoModel()
  InformeseguimientodetalleModel = new InformeseguimientodetalleModel()

  usuarioService = inject(UsuarioService);
  usuariosPara: UsuarioModel[] = [];

  Clasificador_estadoService = inject(Clasificador_estadoService)
  clasificador_area: Clasificador_estadoModel[] = [];
  Clasificador_tipoinforme: Clasificador_estadoModel[] = [];
  // === CABECERA ===
  informeForm: FormGroup;
  detalleForm: FormGroup;
  id!: number;
  @ViewChild(ToastMensajeComponentComponent) toast!: ToastMensajeComponentComponent;
  isNuevo = false;
  // rellenar con combos de usuarios
  usuarios = [
    { id: 1, nombre: 'Juan Pérez' },
    { id: 2, nombre: 'María López' },
  ];

  // rellenar con Clasificador
  tiposInforme = [
    { id: 1, nombre: 'Informe Médico' },
    { id: 2, nombre: 'Informe Técnico' },
  ];


  // rellenar con calsificador
  areas = [
    { id: 1, nombre: 'Emergencias' },
    { id: 2, nombre: 'Pediatría' },
    { id: 3, nombre: 'UCI' },
  ];

  detalles: InformeseguimientodetalleModel[] = [];
  //para guardar el idusuario
  //idusuario: localStorage.getItem('parmid')||''
  constructor(
    private fb: FormBuilder,
    private informeseguimientoService: InformeseguimientoService,
    private informeseguimientodetalleService: InformeseguimientodetalleService,
    private router: Router
  ) {
    this.informeForm = this.fb.group({
      idusuariodestino: [null, Validators.required],
      idusuarioorigen: [null, Validators.required],
      idtipoinforme: [null, Validators.required],
      referencia: [''],
      fechainicio: [new Date().toISOString().slice(0, 10)], // hoy
      fechafinal: [new Date().toISOString().slice(0, 10)],
      fechapresentacion: [new Date().toISOString().slice(0, 10)],
      recomendaciones: ['']
    });

    this.detalleForm = this.fb.group({
      idarea: [null, Validators.required],
      numerodecamas: [''],
      observaciones: [''],
      recomendaciones: ['']
    });
  }


  procedureParam = new ProcedureParam();
  cla_areas = new ProcedureParam();
  cla_tipoinforme = new ProcedureParam();
  ngOnInit() {

    const idParam = this.cargarUsuarios();
    this.cbxAreas();
    this.cbxTipoInforme();
    if (idParam === '0' || idParam == null) {
      this.isNuevo = true
      this.prepararNuevo()
    } else {
      const idNum = Number(idParam);
      if (!isNaN(idNum) && idNum > 0) {
        this.isNuevo = false
        this.cargarInforme(idNum);
      } else {
        alert("nose que tenia que poner aqui ")
      }
    }
  }
  p: ProcedureParam = new ProcedureParam();

  private cargarUsuarios() {
    const idParam = this.activatedRoute.snapshot.paramMap.get('id');
    this.usuarioService.selUsuario(
      this.procedureParam
    )
      .subscribe(resp => {
        this.usuariosPara = resp.info.item;
      });
    return idParam;
  }



  private cbxAreas() {
    this.cla_areas.inicia();
    this.cla_areas.pCampo0 = "Nidestadopadre",
      this.cla_areas.pValor0 = "1000",

      this.Clasificador_estadoService.selClasificador_estado(this.cla_areas).subscribe(resp => {
        this.clasificador_area = resp.info.item;
      });
  }



  private cbxTipoInforme() {
    this.cla_areas.inicia();
    this.cla_areas.pCampo0 = "Nidestadopadre",
      this.cla_areas.pValor0 = "2000",

      this.Clasificador_estadoService.selClasificador_estado(this.cla_areas).subscribe(resp => {
        this.Clasificador_tipoinforme = resp.info.item;
      });
  }

  cargarInforme(id: number) {
    // carga datos dde cabezera
    this.informeseguimienoModel.idinformeseguimiento = id
    this.informeseguimientoService.getInformeseguimiento(this.informeseguimienoModel).subscribe((resp) => {
      const datos_infomre = resp.info.item[0];
      this.informeForm.patchValue({
        idusuario: datos_infomre.idusuario,
        idusuariodestino: datos_infomre.idusuariodestino,
        idusuarioorigen: datos_infomre.idusuarioorigen,
        idtipoinforme: datos_infomre.idtipoinforme,
        referencia: datos_infomre.referencia,
        fehcainicio: datos_infomre.fechainicio,
        fechafinal: datos_infomre.fechafinal,
        fechapresentacion: datos_infomre.fechapresentacion,
        recomendaciones: datos_infomre.recomendaciones,
      })
      this.informeseguimienoModel = datos_infomre
    })
    // carga datos del detalle


    this.p.inicia()
    this.p.pCampo0 = "Nidinformeseguimiento",
      this.p.pValor0 = id.toString(),
      this.informeseguimientodetalleService.selInformeseguimientodetalle(this.p).subscribe((resp) => {
        const listaDetalles = resp.info.item || [];

        // Limpiar el array antes de llenar
        this.detalles = [];

        listaDetalles.forEach((d: any) => {
          const detalle: InformeseguimientodetalleModel = {
            idinformeseguimientodetalle: d.idinformeseguimientodetalle,
            idinformeseguimiento: d.idinformeseguimiento,
            idarea: d.idarea,
            numerodecamas: d.numerodecamas,
            observaciones: d.observaciones,
            recomendaciones: d.recomendaciones
          };
          this.detalles.push(detalle);
        });

        // Si querés que el formulario detalle muestre el primero
        if (this.detalles.length > 0) {
          this.detalleForm.patchValue(this.detalles[0]);
        }
      });
  }
  prepararNuevo() {
    this.informeForm.reset()
    this.detalleForm.reset()
  }
  agregarDetalle() {
    const detalle: InformeseguimientodetalleModel = {
      idinformeseguimientodetalle: 0,
      idinformeseguimiento: 0, // se asignará después de guardar la cabecera
      idarea: this.detalleForm.value.idarea ?? 0,
      numerodecamas: this.detalleForm.value.numerodecamas ?? '',
      observaciones: this.detalleForm.value.observaciones ?? '',
      recomendaciones: this.detalleForm.value.recomendaciones ?? ''
    };

    this.detalles.push(detalle);
    this.detalleForm.reset();
  }

  eliminarDetalle(index: number) {
    this.detalles.splice(index, 1);
  }

  getAreaNombre(id: number): string {
    return this.clasificador_area.find(a => a.idclasificador_estado === id)?.nombreestado || 'Sin área';
  }

  getTotalCamas(): number {
    return this.detalles.reduce((total, d) => total + (parseInt(d.numerodecamas) || 0), 0);
  }

  loading = false;
  guardarInforme() {
    if (!this.informeForm.valid) {

      this.toast.mostrar("Completa los campos obligatorios de la cabecera", "error");
      return;
    }



    this.loading = true; // 🔹 Activar spinner
    const idParam = this.activatedRoute.snapshot.paramMap.get('id');
    const idInforme = idParam ? Number(idParam) : 0;

    const informeModel: InformeseguimientoModel = {
      ...this.informeForm.value,
      idusuario: localStorage.getItem("idusuario"),
      idinformeseguimiento: idInforme,
      fechainicio: this.informeForm.value.fechainicio || new Date(),
      fechafinal: this.informeForm.value.fechafinal || new Date(),
      fechapresentacion: this.informeForm.value.fechapresentacion || new Date()
    } as InformeseguimientoModel;

    // Determinar si es nuevo o edición
    const esEdicion = idInforme > 0;

    // Función que guarda o actualiza la cabecera
    const observableCabecera = esEdicion
      ? this.informeseguimientoService.updInformeseguimiento(informeModel)
      : this.informeseguimientoService.addInformeseguimiento(informeModel);

    observableCabecera.subscribe({
      next: (respCabecera) => {
        // Obtener el ID de la cabecera (para nuevos, viene del resp; para editar ya existe)
        const idCabecera = esEdicion
          ? informeModel.idinformeseguimiento
          : respCabecera.info.item[0]?.idinformeseguimiento || 0;

        if (idCabecera === 0) {
          alert('Error: No se pudo obtener el ID de la cabecera');
          this.loading = false;
          return;
        }

        // Guardar o actualizar detalles
        const detallesParaGuardar = this.detalles.map(d => ({
          ...d,
          idinformeseguimiento: idCabecera
        }));
        if (detallesParaGuardar.length === 0) {
          this.toast.mostrar("Debe Agregar al menos un detalle", "error");
          this.loading = false;
          return;
        }
        detallesParaGuardar.forEach(detalle => {
          const obsDetalle = detalle.idinformeseguimientodetalle && detalle.idinformeseguimientodetalle > 0
            ? this.informeseguimientodetalleService.updInformeseguimientodetalle(detalle)
            : this.informeseguimientodetalleService.addInformeseguimientodetalle(detalle);

          obsDetalle.subscribe({
            next: () => console.log('Detalle guardado/actualizado', detalle),
            error: (err) => console.error('Error guardando detalle', err)
          });
        });
        this.loading = false;
        // alert(`Informe ${esEdicion ? 'modificado' : 'guardado'} correctamente`);
        this.toast.mostrar(`Informe ${esEdicion ? 'modificado' : 'guardado'} correctamente`, 'success');

        this.router.navigate(['/inf/informeseguimiento']);
        this.informeForm.reset();
        this.detalles = [];
      },
      error: (err) => {
        this.loading = false;
        console.error('Error guardando informe', err);
        alert('Error guardando la cabecera del informe');
      }
    });
  }



}
