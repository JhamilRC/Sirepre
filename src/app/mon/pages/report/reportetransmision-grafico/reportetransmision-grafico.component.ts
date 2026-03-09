// reportetransmision-grafico.component.ts
import { Component, signal, computed, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { BaseChartDirective } from 'ng2-charts';
import { ChartConfiguration, ChartOptions, Chart, registerables } from 'chart.js';
import { rxResource } from '@angular/core/rxjs-interop';
import { ProcedureParam } from '@auth/interfaces/_procedure.interface';
import { Drive_mesa_operador_detaleService } from '@mon/services/drive_mesa_operador_detale.service';
import { map } from 'rxjs';
import { Drive_mesa_operador_detaleModel } from '@mon/models/drive_mesa_operador_detale.model';
import ChartDataLabels from 'chartjs-plugin-datalabels';

// import { Chart, registerables } from 'chart.js';
Chart.register(...registerables, ChartDataLabels);
// import { Chart } from 'node_modules/chart.js/dist';

@Component({
  selector: 'app-reportetransmision-grafico',
  standalone: true,
  imports: [CommonModule, BaseChartDirective],
  templateUrl: './reportetransmision-grafico.component.html',
  styleUrls: ['./reportetransmision-grafico.component.css']
})
export class ReportetransmisionGraficoComponent {
  // 1) señales
  ActasOk = signal(0);
  ActasNoOk = signal(0);
  ActasObs = signal(0);
  Total = signal(0);

  // datos computados
  pieChartData = computed<ChartConfiguration<'pie'>['data']>(() => ({
    labels: [
      `Transmitidas: ${this.ActasOk()}`,
      `No Transmitidas: ${this.ActasNoOk()}`,
      `Observadas: ${this.ActasObs()}`,
    ],
    datasets: [{
      data: [this.ActasOk(), this.ActasNoOk(), this.ActasObs()],
      backgroundColor: ['#4caf50', '#f44336', '#ffeb2b'], // verde / rojo (opcional)
      hoverOffset: 10
    }]
  }));

  // 2) ¡declara aquí pieChartPlugins!
  public pieChartPlugins = [ChartDataLabels];

  // opciones
  pieChartOptions: ChartOptions<'pie'> = {
    responsive: true,
    maintainAspectRatio: false,  // permite controlar el alto vía CSS/Tailwind
    plugins: {
      legend: { position: 'top' },
      title: { display: false },
      datalabels: {
        // calculamos % sobre la suma real de los datos
        formatter: (value, ctx) => {
          const data = ctx.chart.data.datasets![0].data as number[];
          const sum = data.reduce((a, b,c) => a + +b + +c, 0) || 1;
          return ((value as number) / (sum as number) * 100).toFixed(1) + '%';
        },
        color: '#fff',
        font: { weight: 'bold', size: 14 }
      }
    }
  };

  // servicio & recurso
  driveService = inject(Drive_mesa_operador_detaleService);
  procedureParam = new ProcedureParam();
  drive_mesa_operador_detaleModel = new Drive_mesa_operador_detaleModel();
  driveResource = rxResource({
    request: () => {
      this.procedureParam.inicia();
      this.procedureParam.pCampo0 = 'Nidusuario';
      this.procedureParam.pValor0 = localStorage.getItem('idusuario') || '0';
      this.procedureParam.pCampo1 = 'Ocodigomesa';
      this.procedureParam.pValor1 = 'asc';
      return {};
    },
    loader: () =>
      this.driveService
        .papDrive_mesa_operador_detale(
          this.drive_mesa_operador_detaleModel,
          'R',
          'mon_pap_drive_mesa_operador_detale'
        )
        .pipe(map(resp => {
          this.ActasOk.set(resp[1]?.cantidad || 0);
          this.ActasNoOk.set(resp[0]?.cantidad || 0);
          this.ActasObs.set(resp[2]?.cantidad || 0);
          //this.ActasObs.set(600);
          console.log(resp);
          // this.ActasOk.set(resp[0]?.cantidad || 0);
          // this.ActasNoOk.set(resp[1]?.cantidad || 0);
          this.Total.set(parseInt(resp[0]?.cantidad) + parseInt(resp[1]?.cantidad)+ parseInt(resp[2]?.cantidad));
          return resp;
        }))
  });
}
