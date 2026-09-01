import { AfterViewInit, Component, DestroyRef, OnInit, inject } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { MatDialog } from '@angular/material/dialog';
import { Router } from '@angular/router';
import { Chart, ChartConfiguration, ChartData, ChartType, registerables } from 'chart.js';
import { Store } from '@ngrx/store';
import { combineLatest, map, Observable, take } from 'rxjs';

import { AuthService } from '../../auth/services/auth.service';
import { PeriodoModalComponent } from '../modal/periodo-modal/periodo-modal.component';
import { NovaMovimentacaoComponent } from '../modal/nova-movimentacao/nova-movimentacao.component';
import { AdicionarPatrimonioComponent } from '../modal/adicionar-patrimonio/adicionar-patrimonio.component';
import {
  MonthlyPatrimonyTotalDTO,
  MOVEMENT_TYPE_RECEITA_ID,
  MovementDTO,
  PATRIMONY_STATUS_ATIVO,
} from 'src/app/core/models/api.models';
import {
  selectAppCategorias,
  selectAppDateRange,
  selectAppDespesas,
  selectAppHistoricoPatrimonio,
  selectAppPatrimonios,
  selectAppPatrimoniosPorMes,
  selectAppPatrimonioTotalPorMes,
  selectAppReceitas,
} from 'src/app/store';
import * as AppActions from 'src/app/store/actions';

Chart.register(...registerables);

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss'],
})
export class DashboardComponent implements OnInit, AfterViewInit {
  private readonly destroyRef = inject(DestroyRef);
  private readonly cores = [
    '#10b981',
    '#f43f5e',
    '#3b82f6',
    '#f59e0b',
    '#8b5cf6',
    '#06b6d4',
    '#84cc16',
    '#ef4444',
  ];

  userName: string = '';
  rangeData$ = this.store.select(selectAppDateRange);
  mostrarCardReceitaMes = false;
  mostrarCardDespesaMes = false;
  mostrarCardPatrimonioMes = false;
  receitaTotal$!: Observable<number>;
  despesaTotal$!: Observable<number>;
  patrimonioTotal$!: Observable<number>;
  saldoTotal$!: Observable<number>;
  patrimoniosPorMes$!: Observable<MonthlyPatrimonyTotalDTO[]>;
  patrimonioTotalPorMes$!: Observable<number>;
  historicoPatrimonio$!: Observable<{ month: number; total: number }[]>;
  listaCategorias$ = this.store.select(selectAppCategorias);

  private categoriasMap = new Map<number, string>();

  readonly receitasDespesasChartType: ChartType = 'bar';
  receitasDespesasChartData: ChartData<'bar'> = this.criarDadosReceitasDespesas(0, 0);
  despesasPorCategoriaChartData: ChartData<'doughnut'> = this.criarDadosDespesasPorCategoria([]);
  receitasPorCategoriaChartData: ChartData<'doughnut'> = this.criarDadosReceitasPorCategoria([]);
  readonly receitasPorCategoriaChartType = 'doughnut' as const;
  readonly despesasPorCategoriaChartType = 'doughnut' as const;
  readonly receitasPorCategoriaChartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    cutout: '60%',
    plugins: {
      legend: {
        position: 'bottom',
      },
    },
  } as ChartConfiguration['options'];
  readonly despesasPorCategoriaChartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    cutout: '60%',
    plugins: {
      legend: {
        position: 'bottom',
      },
    },
  } as ChartConfiguration['options'];
  readonly receitasDespesasChartOptions: ChartConfiguration<'bar'>['options'] = {
    responsive: true,
    maintainAspectRatio: false,
    animation: {
      duration: 750,
      easing: 'easeOutQuart',
    },
    layout: {
      padding: { top: 8, right: 8, bottom: 0, left: 0 },
    },
    plugins: {
      legend: { display: false },
      tooltip: {
        backgroundColor: 'rgba(17, 24, 39, 0.92)',
        titleColor: '#f9fafb',
        bodyColor: '#f3f4f6',
        titleFont: { size: 13, weight: '600' },
        bodyFont: { size: 13 },
        padding: 12,
        cornerRadius: 10,
        displayColors: true,
        boxPadding: 6,
        callbacks: {
          label: (context) => this.formatarMoeda(Number(context.parsed.y ?? 0)),
        },
      },
    },
    scales: {
      x: {
        border: { display: false },
        grid: { display: false },
        ticks: {
          color: '#6b7280',
          font: { size: 12, weight: '600' },
        },
      },
      y: {
        beginAtZero: true,
        border: { display: false },
        grid: {
          color: 'rgba(148, 163, 184, 0.25)',
          tickLength: 0,
        },
        ticks: {
          color: '#9ca3af',
          padding: 8,
          font: { size: 11 },
          callback: (value) => this.formatarMoedaCompacta(Number(value)),
        },
      },
    },
  };

  readonly patrimonioMensalChartType: ChartType = 'line';
  patrimonioMensalChartData: ChartData<'line'> = this.criarDadosPatrimonioMensal([], []);
  readonly patrimonioMensalChartOptions: ChartConfiguration<'line'>['options'] = {
    responsive: true,
    maintainAspectRatio: false,
    interaction: {
      mode: 'index',
      intersect: false,
    },
    animation: {
      duration: 850,
      easing: 'easeOutQuart',
    },
    layout: {
      padding: { top: 8, right: 12, bottom: 0, left: 0 },
    },
    plugins: {
      legend: { display: false },
      tooltip: {
        backgroundColor: 'rgba(17, 24, 39, 0.92)',
        titleColor: '#f9fafb',
        bodyColor: '#f3f4f6',
        titleFont: { size: 13, weight: '600' },
        bodyFont: { size: 13 },
        padding: 12,
        cornerRadius: 10,
        displayColors: false,
        callbacks: {
          label: (context) => this.formatarMoeda(Number(context.parsed.y ?? 0)),
        },
      },
    },
    elements: {
      line: {
        borderJoinStyle: 'round',
      },
    },
    scales: {
      x: {
        border: { display: false },
        grid: { display: false },
        ticks: {
          color: '#6b7280',
          font: { size: 12, weight: '600' },
        },
      },
      y: {
        beginAtZero: true,
        border: { display: false },
        grid: {
          color: 'rgba(148, 163, 184, 0.25)',
          tickLength: 0,
        },
        ticks: {
          color: '#9ca3af',
          padding: 8,
          font: { size: 11 },
          callback: (value) => this.formatarMoedaCompacta(Number(value)),
        },
      },
    },
  };

  constructor(
    private authService: AuthService,
    private router: Router,
    private dialog: MatDialog,
    public store: Store
  ) {}

  ngAfterViewInit(): void {
    if (!this.authService.isAuthenticated()) {
      return;
    }

    this.rangeData$.pipe(take(1)).subscribe((range) => {
      if (!range.start || !range.end) {
        this.abrirModalIntervalo();
      }
    });
  }

  ngOnInit(): void {
    const user = this.authService.getCurrentUser();
    if (!user) {
      this.router.navigate(['/auth']);
      return;
    }
    this.userName = user.userName;

    this.store.dispatch(
      AppActions.buscarCategorias({ userId: user.userId })
    );

    this.store.dispatch(
      AppActions.buscarPatrimoniosPorMes({ userId: user.userId })
    );

    const agora = new Date();
    this.store.dispatch(
      AppActions.buscarHistoricoPatrimonio({
        userId: user.userId,
        year: agora.getFullYear(),
        month: agora.getMonth() + 1,
      })
    );

    this.receitaTotal$ = this.store
      .select(selectAppReceitas)
      .pipe(
        map((receitas) =>
          receitas.reduce((acc, receita) => acc + receita.price, 0)
        )
      );

    this.despesaTotal$ = this.store
      .select(selectAppDespesas)
      .pipe(
        map((despesas) =>
          despesas.reduce((acc, despesa) => acc + despesa.price, 0)
        )
      );

    this.patrimonioTotal$ = this.store.select(selectAppPatrimonios).pipe(
      map((patrimonios) =>
        patrimonios
          .filter(
            (item) =>
              item.status === PATRIMONY_STATUS_ATIVO || item.status == null
          )
          .reduce((acc, item) => acc + item.price, 0)
      )
    );

    this.historicoPatrimonio$ = this.store.select(selectAppHistoricoPatrimonio).pipe(
      map((historico) =>
        historico.map((patrimoniosMes) => ({
          month: patrimoniosMes.mesReferencia,
          total: patrimoniosMes.patrimonios.reduce(
            (acc, item) => acc + item.price,
            0
          ),
        }))
      )
    );

    this.patrimoniosPorMes$ = this.store.select(selectAppPatrimoniosPorMes);
    this.patrimonioTotalPorMes$ = this.store.select(selectAppPatrimonioTotalPorMes);

    combineLatest([
      this.store.select(selectAppDespesas),
      this.store.select(selectAppReceitas),
      this.listaCategorias$,
    ])
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe(([despesas, receitas, categorias]) => {
        this.categoriasMap.clear();
        categorias.forEach((categoria) => {
          this.categoriasMap.set(categoria.id, categoria.name);
        });
        this.atualizarGraficoDespesasPorCategoria(despesas ?? []);
        this.atualizarGraficoReceitasPorCategoria(receitas ?? []);
      });
    this.saldoTotal$ = combineLatest([
      this.receitaTotal$,
      this.despesaTotal$,
    ]).pipe(map(([receitas, despesas]) => receitas - despesas));

    combineLatest([this.receitaTotal$, this.despesaTotal$])
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe(([receitas, despesas]) => {
        this.atualizarGraficoReceitasDespesas(receitas, despesas);
      });

    this.historicoPatrimonio$
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe((historico) => {
        this.atualizarGraficoPatrimonioMensal(historico ?? []);
      });
  }

  private atualizarGraficoReceitasDespesas(receitas: number, despesas: number): void {
    this.receitasDespesasChartData = this.criarDadosReceitasDespesas(receitas, despesas);
  }

  private atualizarGraficoDespesasPorCategoria(despesas: MovementDTO[]): void {
    this.despesasPorCategoriaChartData = this.criarDadosDespesasPorCategoria(despesas);
  }

  private atualizarGraficoReceitasPorCategoria(receitas: MovementDTO[]): void {
    this.receitasPorCategoriaChartData = this.criarDadosReceitasPorCategoria(receitas);
  }

  private atualizarGraficoPatrimonioMensal(
    historico: Array<{ month: number; total: number }>
  ): void {
    const serie = this.montarSeriePatrimonioMensal(historico);
    this.patrimonioMensalChartData = this.criarDadosPatrimonioMensal(
      serie.map((item) => item.label),
      serie.map((item) => item.total)
    );
  }

  private criarDadosReceitasDespesas(
    receitas: number,
    despesas: number
  ): ChartData<'bar'> {
    return {
      labels: ['Receitas', 'Despesas'],
      datasets: [
        {
          data: [receitas, despesas],
          backgroundColor: ['rgba(16, 185, 129, 0.85)', 'rgba(244, 63, 94, 0.85)'],
          hoverBackgroundColor: ['#059669', '#e11d48'],
          borderColor: ['transparent', 'transparent'],
          borderWidth: 0,
          borderRadius: 14,
          borderSkipped: false,
          maxBarThickness: 64,
          categoryPercentage: 0.55,
          barPercentage: 0.8,
        },
      ],
    };
  }

  private criarDadosPatrimonioMensal(
    labels: string[],
    values: number[]
  ): ChartData<'line'> {
    return {
      labels,
      datasets: [
        {
          label: 'Patrimônio',
          data: values,
          borderColor: '#667eea',
          backgroundColor: (context) => {
            const { chart } = context;
            const { ctx, chartArea } = chart;
            if (!chartArea) {
              return 'rgba(102, 126, 234, 0.16)';
            }
            const gradient = ctx.createLinearGradient(
              0,
              chartArea.top,
              0,
              chartArea.bottom
            );
            gradient.addColorStop(0, 'rgba(102, 126, 234, 0.42)');
            gradient.addColorStop(0.55, 'rgba(118, 75, 162, 0.16)');
            gradient.addColorStop(1, 'rgba(118, 75, 162, 0.02)');
            return gradient;
          },
          pointBackgroundColor: '#ffffff',
          pointBorderColor: '#667eea',
          pointBorderWidth: 3,
          pointRadius: 5,
          pointHoverRadius: 7,
          pointHoverBackgroundColor: '#667eea',
          pointHoverBorderColor: '#ffffff',
          pointHoverBorderWidth: 3,
          borderWidth: 3,
          fill: true,
          tension: 0.4,
        },
      ],
    };
  }

  private montarSeriePatrimonioMensal(
    historico: Array<{ month: number; total: number }>
  ): Array<{ label: string; total: number }> {
    if (!historico.length) {
      return [];
    }

    return [...historico]
      .reverse()
      .map((item) => ({
        label: this.formatarMes(item.month),
        total: Number(item.total ?? 0),
      }));
  }

  private formatarMes(month: number): string {
    const agora = new Date();
    return new Date(agora.getFullYear(), month - 1, 1).toLocaleDateString(
      'pt-BR',
      {
        month: 'short',
        year: '2-digit',
      }
    );
  }

  private formatarMoeda(value: number): string {
    return value.toLocaleString('pt-BR', {
      style: 'currency',
      currency: 'BRL',
    });
  }

  private formatarMoedaCompacta(value: number): string {
    return value.toLocaleString('pt-BR', {
      style: 'currency',
      currency: 'BRL',
      notation: 'compact',
      maximumFractionDigits: 1,
    });
  }

  logout(): void {
    this.authService.logout();
    this.router.navigate(['/auth']);
  }

  abrirModalNovaMovimentacao(): void {
    const modalRef = this.dialog.open(NovaMovimentacaoComponent, {
      width: '600px',
      maxWidth: '95vw',
      autoFocus: false,
    });

    modalRef.afterClosed().subscribe((result) => {
      if (!result?.saved) {
        return;
      }

      if (result.typeId === MOVEMENT_TYPE_RECEITA_ID) {
        this.abrirCardReceitas();
      } else {
        this.abrirCardDespesas();
      }
    });
  }

  abrirModalAdicionarPatrimonio(): void {
    const modalRef = this.dialog.open(AdicionarPatrimonioComponent, {
      width: '600px',
      maxWidth: '95vw',
      autoFocus: false,
    });

    modalRef.afterClosed().subscribe((result) => {
      if (!result?.saved) {
        return;
      }

      const user = this.authService.getCurrentUser();
      if (!user) {
        return;
      }

      const agora = new Date();
      this.abrirCardPatrimonio({
        year: agora.getFullYear(),
        month: agora.getMonth() + 1,
      });
      this.store.dispatch(
        AppActions.buscarHistoricoPatrimonio({
          userId: user.userId,
          year: agora.getFullYear(),
          month: agora.getMonth() + 1,
        })
      );
      this.store.dispatch(
        AppActions.buscarPatrimoniosPorMes({ userId: user.userId })
      );
    });
  }

  abrirModalIntervalo(): void {
    const modalRef = this.dialog.open(PeriodoModalComponent, {
      width: '800px',
      maxWidth: '95vw',
      autoFocus: false,
    });

    modalRef.afterClosed().subscribe((result) => {
      if (result) {
        console.log('Período selecionado:', result);
        this.store.dispatch(AppActions.setDateRange({ start: result.dataInicio, end: result.dataFim }));
        this.rangeData$.pipe(take(1)).subscribe((range) => {
          console.log('Período atual no estado global:', range);
          this.abrirCardReceitas();
          this.abrirCardDespesas();
          this.abrirCardPatrimonio({ year: result.dataInicio.getFullYear(), month: result.dataInicio.getMonth() + 1 });
          const userId = this.authService.getCurrentUser()?.userId;
          if (userId) {
            this.store.dispatch(
              AppActions.buscarPatrimoniosForUser({
                userId,
                year: result.dataInicio.getFullYear(),
                month: result.dataInicio.getMonth() + 1,
              })
            );
            this.store.dispatch(AppActions.buscarPatrimoniosPorMes({ userId }));
            this.store.dispatch(AppActions.buscarHistoricoPatrimonio({ userId, year: result.dataInicio.getFullYear(), month: result.dataInicio.getMonth() + 1 }));
          }
        });
      }
    });
  }

  abrirCardReceitas(): void {
    this.mostrarCardReceitaMes = true;
  
    this.rangeData$
      .pipe(take(1))
      .subscribe((range) => {
        if (!range.start || !range.end) {
          return;
        }

        this.store.dispatch(
          AppActions.buscarReceitasMes({
            start: range.start,
            end: range.end,
            page: 0,
            size: 100
          })
        );
      });
  }

  abrirCardDespesas(): void {
    this.mostrarCardDespesaMes = true;

    this.rangeData$
      .pipe(take(1))
      .subscribe((range) => {
        if (!range.start || !range.end) {
          return;
        }

        this.store.dispatch(
          AppActions.buscarDespesasMes({
            start: range.start,
            end: range.end,
            page: 0,
            size: 100
          })
        );
      });
  }

  abrirCardPatrimonio(periodo?: { year: number, month: number } | null): void {
    this.mostrarCardPatrimonioMes = true;
    const user = this.authService.getCurrentUser();
    if (!user) {
      this.router.navigate(['/auth']);
      return;
    }
    if (periodo) {
      this.store.dispatch(
        AppActions.buscarPatrimoniosForUser({
          page: 0,
          size: 100,
          userId: user.userId,
          year: periodo.year,
          month: periodo.month,
        })
      );
    } else {
      this.rangeData$.pipe(take(1)).subscribe((periodo) => {
        if (periodo.end) {
          this.store.dispatch(AppActions.buscarPatrimoniosForUser({
            page: 0,
            size: 100,
            userId: user.userId,
            year: periodo.end.getFullYear(),
            month: periodo.end.getMonth() + 1
          }));
        } else {
          this.store.dispatch(AppActions.buscarPatrimoniosForUser({ page: 0, size: 100, userId: user.userId }));
        }
      });
    }
    
  }

  private obterCorDespesasPorCategoria(index: number): string {
    return this.cores[index % this.cores.length];
  }
  
  private obterCorHoverDespesasPorCategoria(index: number): string {
    return this.cores[index % this.cores.length];
  }

  private criarDadosDespesasPorCategoria(
    despesas: MovementDTO[]
  ): ChartData<'doughnut'> {
  
    const categorias = new Map<number, number>();
  
    despesas.forEach((despesa) => {
      const totalAtual = categorias.get(despesa.categoryId) ?? 0;
      categorias.set(despesa.categoryId, totalAtual + despesa.price);
    });
  
    const labels = Array.from(categorias.keys()).map(
      (id) => this.categoriasMap.get(id) ?? `Categoria ${id}`
    );
  
    const valores = Array.from(categorias.values());
  
    return {
      labels,
      datasets: [
        {
          data: valores,
          backgroundColor: valores.map((_, index) =>
            this.obterCorDespesasPorCategoria(index)
          ),
          hoverBackgroundColor: valores.map((_, index) =>
            this.obterCorHoverDespesasPorCategoria(index)
          ),
          borderColor: '#fff',
          borderWidth: 2,
        },
      ],
    };
  }

  private criarDadosReceitasPorCategoria(
    receitas: MovementDTO[]
  ): ChartData<'doughnut'> {
    const categorias = new Map<number, number>();
    receitas.forEach((receita) => {
      const totalAtual = categorias.get(receita.categoryId) ?? 0;
      categorias.set(receita.categoryId, totalAtual + receita.price);
    });
    const labels = Array.from(categorias.keys()).map(
      (id) => this.categoriasMap.get(id) ?? `Categoria ${id}`
    );
    const valores = Array.from(categorias.values());
    return {
      labels,
      datasets: [
        {
          data: valores,
          backgroundColor: valores.map((_, index) =>
            this.obterCorReceitasPorCategoria(index)
          ),
          hoverBackgroundColor: valores.map((_, index) =>
            this.obterCorHoverReceitasPorCategoria(index)
          ),
          borderColor: '#fff',
          borderWidth: 2,
        },
      ],
    };
  }
  private obterCorReceitasPorCategoria(index: number): string {
    return this.cores[index % this.cores.length];
  }

  private obterCorHoverReceitasPorCategoria(index: number): string {
    return this.cores[index % this.cores.length];
  }
}
