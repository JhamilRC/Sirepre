import { Component, effect, inject, OnInit, Signal, signal } from '@angular/core';
import { rxResource } from '@angular/core/rxjs-interop';
import { ActivatedRoute, Router } from '@angular/router';
import { ProcedureParam } from '@auth/interfaces/_procedure.interface';
import { IInformeseguimiento } from '@inf/interfaces/informeseguimiento.interface';
import { IInformeseguimientodetalle } from '@inf/interfaces/informeseguimientodetalle.interface';
import { InformeseguimientoModel } from '@inf/models/informeseguimiento.model';
import { InformeseguimientodetalleModel } from '@inf/models/informeseguimientodetalle.model';
import { InformeseguimientoService } from '@inf/services/informeseguimiento.service';
import { InformeseguimientodetalleService } from '@inf/services/informeseguimientodetalle.service';
import { Clasificador_estadoModel } from '@seg/models/clasificador_estado.model';
import { of } from "rxjs";
import { delay, map, tap } from "rxjs/operators";

@Component({
  selector: 'app-informeseguimiento-reporte-page',
  imports: [],
  templateUrl: './informeseguimiento-reporte-page.component.html',
  styleUrl: './informeseguimiento-reporte-page.component.css'
})
export class InformeseguimientoReportePageComponent implements OnInit {
  informeseguimientoService = inject(InformeseguimientoService);
  informeseguimientodetalleService = inject(InformeseguimientodetalleService);
  constructor(private router: Router, private route: ActivatedRoute) { }

  // servicio & recurso

  procedureParam = new ProcedureParam();
  tipo: string = 'O';
  informeseguimientodetalleModel = new InformeseguimientodetalleModel();
  informeseguimientoModel = new InformeseguimientoModel();
  driveResource = rxResource({
    request: () => {
      this.procedureParam.inicia();
      this.procedureParam.pCampo0 = 'T';
      this.procedureParam.pValor0 = '';

      return {};
    },
    loader: () =>
      this.informeseguimientoService.papInformeseguimiento(
        this.informeseguimientoModel,
        this.tipo,
        'inf_pap_informeseguimiento'
      )
        .pipe(map(resp => {

          return resp;
        }))
  });
  estados: IInformeseguimiento[] = [];
  listaDetalles: IInformeseguimientodetalle[] = [];
  dt = new Date();
  pidreporte = '0';
  ngOnInit(): void {
    this.pidreporte = this.route.snapshot.paramMap.get('id') || '0';
    this.informeseguimientoModel.idinformeseguimiento = parseInt(this.pidreporte);
    console.log('dato:');
    console.log(this.informeseguimientoModel);
    this.informeseguimientoService.papInformeseguimiento(
      this.informeseguimientoModel,
      'C',
      'inf_pap_informeseguimiento'
    )
      .subscribe(list => {
        this.estados = list;
        console.log('lista');
        console.log(list);
        this.procedureParam.pCampo0 = "Nidinformeseguimiento",
          this.procedureParam.pValor0 = this.pidreporte,
          this.informeseguimientodetalleService.selInformeseguimientodetalle(this.procedureParam).subscribe((resp) => {
            this.listaDetalles = resp.info.item || [];
            this.dt.setSeconds(this.dt.getSeconds() + 3);

            of(1, 2, 3)
              .pipe(
                tap(val => console.log("Tap " + val)),
                delay(this.dt)
              )
              .subscribe(
                val => console.log(val),
                e => console.log(e),
                () => {
                  console.log("Complete");
                  this.imprimir();
                }
              );
          });
      });



  }

  imprimir() {
    let printContents = document.getElementById('print')?.innerHTML;

    let originalContents = document.body.innerHTML;
    if (printContents != null) {
      document.body.innerHTML = printContents;
      // document.body.style.scale='0.5';
      // document.body.style.width='100%';
      document.body.style.fontSize = '60%';
      window.print();
      document.body.innerHTML = originalContents;
      // document.body.style.fontSize='100%';
    }
  }
}
