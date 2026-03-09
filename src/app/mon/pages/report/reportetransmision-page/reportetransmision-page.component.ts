// src/app/reportetransmision-page/reportetransmision-page.component.ts
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
//import { ChartDirective, provideCharts, withDefaultRegisterables } from 'ng2-charts';
import { ChartConfiguration, ChartOptions, ChartType } from 'chart.js';
import { BaseChartDirective } from 'ng2-charts';

@Component({
  selector: 'app-reportetransmision-page',
  standalone: true,
  // importamos CommonModule (para directivas como *ngIf/NgFor) 
  // y ChartDirective para <canvas baseChart>
  imports: [CommonModule, BaseChartDirective],
  templateUrl: './reportetransmision-page.component.html',
  styleUrls: ['./reportetransmision-page.component.css']  // <-- plural
})
export class ReportetransmisionPageComponent {
  public chartType: ChartType = 'line';

  public chartData: ChartConfiguration<'line'>['data'] = {
    labels: ['Enero','Febrero','Marzo','Abril','Mayo','Junio'],
    datasets: [
      { data: [65,59,80,81,56,55], label: 'Ventas 2025', fill: true, tension: 0.4 },
      { data: [28,48,40,19,86,27], label: 'Compras 2025', fill: false, borderDash: [5,5] }
    ]
  };

  public chartOptions: ChartOptions<'line'> = {
    responsive: true,
    plugins: {
      legend: { position: 'top' },
      title: { display: true, text: 'Ventas vs Compras' }
    },
    scales: {
      x: { title: { display: true, text: 'Meses' } },
      y: { title: { display: true, text: 'Cantidad' } }
    }
  };
}
