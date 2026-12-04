import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { NgChartsModule } from 'ng2-charts';

import { SharedModule } from '../../shared/shared.module';
import { DashboardComponent } from './dashboard/dashboard.component';
import { PeriodoModalComponent } from './modal/periodo-modal/periodo-modal.component';
import { DespesaMesComponent } from './despesa-mes/despesa-mes.component';
import { ReceitaMesComponent } from './receita-mes/receita-mes.component';
import { PatrimonioMesComponent } from './patrimonio-mes/patrimonio-mes.component';
import { EditarPatrimonioComponent } from './modal/editar-patrimonio/editar-patrimonio.component';
import { AdicionarPatrimonioComponent } from './modal/adicionar-patrimonio/adicionar-patrimonio.component';
import { NovaMovimentacaoComponent } from './modal/nova-movimentacao/nova-movimentacao.component';
import { DashboardChartComponent } from './dashboard-chart/dashboard-chart.component';
import { DashboardGraphsComponent } from './dashboard-graphs/dashboard-graphs.component';

const routes: Routes = [
  {
    path: '',
    component: DashboardComponent,
  },
];

@NgModule({
  declarations: [
    DashboardComponent,
    DashboardChartComponent,
    DashboardGraphsComponent,
    PeriodoModalComponent,
    ReceitaMesComponent,
    DespesaMesComponent,
    PatrimonioMesComponent,
    EditarPatrimonioComponent,
    AdicionarPatrimonioComponent,
    NovaMovimentacaoComponent,
  ],
  imports: [CommonModule, SharedModule, NgChartsModule, RouterModule.forChild(routes)],
})
export class DashboardModule {}
