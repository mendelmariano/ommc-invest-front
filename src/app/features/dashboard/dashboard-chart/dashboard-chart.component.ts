import { Component, Input } from '@angular/core';
import { ChartData, ChartOptions, ChartType } from 'chart.js';

export interface DashboardChartLegend {
  label: string;
  variant: 'income' | 'expense' | 'patrimony';
}

@Component({
  selector: 'app-dashboard-chart',
  templateUrl: './dashboard-chart.component.html',
  styleUrls: ['./dashboard-chart.component.scss'],
})
export class DashboardChartComponent {
  @Input() ariaLabel = '';
  @Input() title = '';
  @Input() subtitle = '';
  @Input() variant: 'compare' | 'patrimony' | 'income' | '' = '';
  @Input() type: ChartType = 'bar';
  @Input() data: ChartData = { datasets: [] };
  @Input() options?: ChartOptions;
  @Input() legends: DashboardChartLegend[] = [];
}
