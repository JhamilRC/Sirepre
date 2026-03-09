import { Component, effect, Inject, inject, OnInit, signal } from '@angular/core';
import { MesaOficialComponentComponent } from '../../components/mesa-oficial-component/mesa-oficial-component.component';
import { rxResource, toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, Router } from '@angular/router';
import { Mesa_oficialService } from '@mon/services/mesa_oficial.service';
import { map } from 'rxjs';
import { Mesa_oficialModel } from '@mon/models/mesa_oficial.model';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { MesatransmisionModel } from '@mon/models/mesatransmision.model';
import { MesatransmisionService } from '@mon/services/mesatransmision.service';
import { QrScannerComponent } from '@shared/qr-scanner/qr-scanner.component';
import { Clasificador_estadoService } from '@seg/services/clasificador_estado.service';
import { ProcedureParam } from '@auth/interfaces/_procedure.interface';
import { Clasificador_estadoModel } from '@seg/models/clasificador_estado.model';
import { Drive_mesa_operador_detaleService } from '@mon/services/drive_mesa_operador_detale.service';
import { Drive_mesa_operador_detaleModel } from '@mon/models/drive_mesa_operador_detale.model';


@Component({
  selector: 'app-mesatransmisiongestion-page',
  imports: [MesaOficialComponentComponent
    , ReactiveFormsModule,
  ],
  templateUrl: './mesatransmisiongestion-page.component.html',
  styleUrl: './mesatransmisiongestion-page.component.css'
})
export class MesatransmisiongestionPageComponent implements OnInit {

  activatedRoute = inject(ActivatedRoute);
  router = inject(Router);
  private selSvc = inject(Clasificador_estadoService);
  procedure: ProcedureParam = new ProcedureParam();
  estados: Clasificador_estadoModel[] = [];
  estadosOriginal: Clasificador_estadoModel[] = [];
  estadosCausal: Clasificador_estadoModel[] = [];
  ngOnInit() {
    // Supongamos que this.mesatransmisionModel ya está instanciado o traído del servicio
    const idParam = this.activatedRoute.snapshot.paramMap.get('id');
    console.log('param');
    console.log(idParam);
    if (idParam === '0' || idParam === null) {
      console.log('limpia');
      this.prepararNuevo();
    } else {
      const idNum = Number(idParam);
      if (!isNaN(idNum) && idNum > 0) {
        this.mesaId.set(idNum);

        this.cargar(idNum);
        this.mesatransmisionForm.patchValue(this.mesatransmisionModel);
        this.procedure.pCampo0 = 'Nidestadopadre';
        this.procedure.pValor0 = '1';
        this.selSvc.selClasificador_estado(this.procedure)
          .subscribe(list => {
            this.estados = list.info.item;
            this.procedure.pCampo0 = 'Nidestadopadre';
            this.procedure.pValor0 = '10000';
            this.selSvc.selClasificador_estado(this.procedure)
              .subscribe(list => {
                this.estadosOriginal = list.info.item;
                this.procedure.pCampo0 = 'Nidestadopadre';
                this.procedure.pValor0 = '20000';
                this.selSvc.selClasificador_estado(this.procedure)
                  .subscribe(list => {
                    this.estadosCausal = list.info.item;
                  });
              });
          });
      }
      else {
        this.router.navigate(['security/sistema']);
      }
    }
  }
  cargar(id: number) {

  }
  prepararNuevo() {
    this.mesatransmisionForm.reset();
  }
  mesatransmisionService = inject(MesatransmisionService);
  // mesatransmisionModel = inject(MesatransmisionModel);
  mesatransmisionModel = new MesatransmisionModel();
  fb = inject(FormBuilder);
  mesatransmisionForm = this.fb.nonNullable.group({
    idmesatransmision: [this.mesatransmisionModel.idmesatransmision],
    codigo_mesa: [this.mesatransmisionModel.codigo_mesa],
    idusuario: [this.mesatransmisionModel.idusuario],
    historial: [this.mesatransmisionModel.historial],
    fechaevento: [this.mesatransmisionModel.fechaevento],
    idestadomesatransmision: [this.mesatransmisionModel.idestadomesatransmision],
    original: [this.mesatransmisionModel.original],
    idcausalnotransmision: [this.mesatransmisionModel.idcausalnotransmision],
    nombrecausalnotransmision: [this.mesatransmisionModel.nombrecausalnotransmision],
    observaciones: [this.mesatransmisionModel.observaciones]
  });
  //mesaId: number = 0;
  mesaId = signal<number>(0);

  // cargarMesa() {
  //   this.mesaId.set(this.mesatransmisionForm.value.codigo_mesa!);
  // }
  drive_mesa_operador_detaleService = inject(Drive_mesa_operador_detaleService);
  drive_mesa_operador_detaleModel: Drive_mesa_operador_detaleModel = new Drive_mesa_operador_detaleModel();
  guardar() {
    const datos: Partial<MesatransmisionModel> = this.mesatransmisionForm.value;
    Object.assign(this.mesatransmisionModel, datos);

    this.mesatransmisionModel.codigo_mesa = this.mesaId() || 0;
    this.mesatransmisionModel.idusuario = parseInt(localStorage.getItem('idusuario') || '0');
    this.drive_mesa_operador_detaleModel.iddrive_mesa_operador_detale = this.mesatransmisionModel.codigo_mesa;
    this.mesatransmisionService.addMesatransmision(this.mesatransmisionModel).subscribe((resp) => {
      this.drive_mesa_operador_detaleService.getDrive_mesa_operador_detaleJSONPorId(this.drive_mesa_operador_detaleModel.iddrive_mesa_operador_detale)
        .subscribe((resp: Drive_mesa_operador_detaleModel) => {
          let drive_mesa_operador_detaleModel: Drive_mesa_operador_detaleModel = new Drive_mesa_operador_detaleModel();
          drive_mesa_operador_detaleModel = resp;
          drive_mesa_operador_detaleModel.idestado = 3;
          this.drive_mesa_operador_detaleService.updDrive_mesa_operador_detale(drive_mesa_operador_detaleModel).subscribe(resp => {
            this.router.navigateByUrl('/mon/mesas');
          });
        });
    });

  }

  cancelar() {
    this.router.navigateByUrl('/mon/mesas');
  }
}
