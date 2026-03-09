import { Component, Input, ElementRef, AfterViewInit, OnChanges, SimpleChanges } from '@angular/core';
import ApexCharts from 'apexcharts';

@Component({
  selector: 'app-donut-chart',
  standalone: true,
  templateUrl: './donut-chart.component-page.component.html',
  styleUrls: ['./donut-chart.component-page.component.css']
})
export class DonutChartComponentPageComponent implements AfterViewInit, OnChanges {

  @Input() confirmados: number = 0;
  @Input() pendientes: number = 0;

  private chart!: ApexCharts;

  constructor(private el: ElementRef) {}

  ngAfterViewInit() {
    this.renderChart();
  }

  ngOnChanges(changes: SimpleChanges) {
    if (this.chart && (changes['confirmados'] || changes['pendientes'])) {
      this.updateChart();
    }
  }

  private renderChart() {
    const total = this.confirmados + this.pendientes;

    const options: ApexCharts.ApexOptions = {
      chart: {
        type: 'donut',
        height: 250,
        foreColor: '#333',
      },
      series: [this.confirmados, this.pendientes], // ← valores reales, no porcentajes
      labels: ['Confirmados', 'Pendientes'],
      colors: ['#22c55e', '#eab308'], // verde y amarillo
      plotOptions: {
        pie: {
          donut: {
            size: '80%',
            labels: {
              show: true,

              total: {
                show: true,
                label: 'Total',
                formatter: () => total.toString()
              }
            }
          }
        }
      },
      dataLabels: {
        enabled: true,
        formatter: (val: number, opts: any) => {
          // Muestra el valor real y el porcentaje sin decimales
          const value = opts.w.config.series[opts.seriesIndex];
          const percentage = val.toFixed(1);
          return `${value} (${percentage}%)`;
        }
      },
      legend: {
        position: 'bottom',
        labels: {
          colors: ['#b45309', '#b45309'] // ← aquí defines el color de cada texto de la leyenda
        }
      },
    };

    this.chart = new ApexCharts(this.el.nativeElement.querySelector('#donutChart'), options);
    this.chart.render();
  }

  private updateChart() {
    const total = this.confirmados + this.pendientes;
    this.chart.updateSeries([this.confirmados, this.pendientes]);
    this.chart.updateOptions({
      plotOptions: {
        pie: {
          donut: {
            labels: {
              total: {
                formatter: () => total.toString()
              }
            }
          }
        }
      }
    });
  }
}
