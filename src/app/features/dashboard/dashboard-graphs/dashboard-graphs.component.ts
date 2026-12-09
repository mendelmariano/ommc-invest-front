import { Component, DestroyRef, inject, OnInit } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import {
  Chart,
  ChartConfiguration,
  ChartData,
  ChartType,
  registerables,
} from 'chart.js';
import { Store } from '@ngrx/store';
import { combineLatest, map } from 'rxjs';

import {
  MovementDTO,
  PatrimonyDTO,
  PATRIMONY_STATUS_ATIVO,
} from 'src/app/core/models/api.models';
import {
  selectAppCategorias,
  selectAppDespesas,
  selectAppHistoricoPatrimonio,
  selectAppPatrimonios,
  selectAppReceitas,
  selectAppReceitasMensais,
} from 'src/app/store';

Chart.register(...registerables);

@Component({
  selector: 'app-dashboard-graphs',
  templateUrl: './dashboard-graphs.component.html',
  styleUrls: ['./dashboard-graphs.component.scss'],
})
export class DashboardGraphsComponent implements OnInit {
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
  private readonly categoriasMap = new Map<number, string>();

  readonly receitasDespesasChartType: ChartType = 'bar';
  receitasDespesasChartData: ChartData<'bar'> = this.criarDadosReceitasDespesas(
    0,
    0,
  );
  despesasPorCategoriaChartData: ChartData<'doughnut'> =
    this.criarDadosPorCategoria([]);
  receitasPorCategoriaChartData: ChartData<'doughnut'> =
    this.criarDadosPorCategoria([]);
  patrimonioPorCategoriaChartData: ChartData<'pie'> =
    this.criarDadosPatrimonioPorCategoria([]);
  readonly receitasPorCategoriaChartType = 'doughnut' as const;
  readonly despesasPorCategoriaChartType = 'doughnut' as const;
  readonly patrimonioPorCategoriaChartType = 'pie' as const;
  readonly receitasPorCategoriaChartOptions =
    this.criarOpcoesGraficoCategoria();
  readonly despesasPorCategoriaChartOptions =
    this.criarOpcoesGraficoCategoria();
  readonly patrimonioPorCategoriaChartOptions =
    this.criarOpcoesGraficoPatrimonio();
  readonly receitasDespesasChartOptions: ChartConfiguration<'bar'>['options'] =
    {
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
            label: (context) =>
              this.formatarMoeda(Number(context.parsed.y ?? 0)),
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
  patrimonioMensalChartData: ChartData<'line'> =
    this.criarDadosPatrimonioMensal([], []);
  readonly patrimonioMensalChartOptions: ChartConfiguration<'line'>['options'] =
    {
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
            label: (context) =>
              this.formatarMoeda(Number(context.parsed.y ?? 0)),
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

  readonly receitaMensalChartType: ChartType = 'line';
  receitaMensalChartData: ChartData<'line'> = this.criarDadosReceitaMensal(
    [],
    [],
  );
  readonly receitaMensalChartOptions: ChartConfiguration<'line'>['options'] = {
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

  constructor(private readonly store: Store) {}

  ngOnInit(): void {
    combineLatest([
      this.store.select(selectAppDespesas),
      this.store.select(selectAppReceitas),
      this.store.select(selectAppCategorias),
      this.store.select(selectAppPatrimonios),
    ])
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe(([despesas, receitas, categorias, patrimonios]) => {
        this.categoriasMap.clear();
        categorias.forEach((categoria) => {
          this.categoriasMap.set(categoria.id, categoria.name);
        });

        const despesasAtuais = despesas ?? [];
        const receitasAtuais = receitas ?? [];
        this.receitasDespesasChartData = this.criarDadosReceitasDespesas(
          this.somarMovimentacoes(receitasAtuais),
          this.somarMovimentacoes(despesasAtuais),
        );
        this.despesasPorCategoriaChartData =
          this.criarDadosPorCategoria(despesasAtuais);
        this.receitasPorCategoriaChartData =
          this.criarDadosPorCategoria(receitasAtuais);
        this.patrimonioPorCategoriaChartData =
          this.criarDadosPatrimonioPorCategoria(patrimonios ?? []);
      });

    this.store
      .select(selectAppHistoricoPatrimonio)
      .pipe(
        map((historico) =>
          historico.map((patrimoniosMes) => ({
            month: patrimoniosMes.mesReferencia,
            total: patrimoniosMes.patrimonios.reduce(
              (acc, item) => acc + item.price,
              0,
            ),
          })),
        ),
        takeUntilDestroyed(this.destroyRef),
      )
      .subscribe((historico) => {
        const serie = this.montarSeriePatrimonioMensal(historico ?? []);
        this.patrimonioMensalChartData = this.criarDadosPatrimonioMensal(
          serie.map((item) => item.label),
          serie.map((item) => item.total),
        );
      });

    this.store
      .select(selectAppReceitasMensais)
      .pipe(
        map((receitas) =>
          (receitas ?? []).flatMap((receita) => {
            const month = this.obterNumeroDoMes(receita.mes);
            const total = Number(receita.totalReceitas);

            return month !== null && Number.isFinite(total)
              ? [{ month, total }]
              : [];
          }),
        ),
        takeUntilDestroyed(this.destroyRef),
      )
      .subscribe((receitasMensais) => {
        const serie = this.montarSerieReceitaMensal(receitasMensais);
        this.receitaMensalChartData = this.criarDadosReceitaMensal(
          serie.map((item) => item.label),
          serie.map((item) => item.total),
        );
      });
  }

  private somarMovimentacoes(movimentacoes: MovementDTO[]): number {
    return movimentacoes.reduce(
      (total, movimentacao) => total + movimentacao.price,
      0,
    );
  }

  private criarOpcoesGraficoCategoria(): ChartConfiguration['options'] {
    return {
      responsive: true,
      maintainAspectRatio: false,
      cutout: '60%',
      plugins: {
        legend: {
          position: 'bottom',
        },
      },
    } as ChartConfiguration['options'];
  }

  private criarOpcoesGraficoPatrimonio(): ChartConfiguration['options'] {
    return {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          position: 'bottom',
        },
        tooltip: {
          callbacks: {
            label: (context) =>
              `${context.label}: ${this.formatarMoeda(Number(context.parsed))}`,
          },
        },
      },
    };
  }

  private criarDadosReceitasDespesas(
    receitas: number,
    despesas: number,
  ): ChartData<'bar'> {
    return {
      labels: ['Receitas', 'Despesas'],
      datasets: [
        {
          data: [receitas, despesas],
          backgroundColor: [
            'rgba(16, 185, 129, 0.85)',
            'rgba(244, 63, 94, 0.85)',
          ],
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
    values: number[],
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
              chartArea.bottom,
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
    historico: Array<{ month: number; total: number }>,
  ): Array<{ label: string; total: number }> {
    return [...historico].reverse().map((item) => ({
      label: this.formatarMes(item.month),
      total: Number(item.total ?? 0),
    }));
  }

  private criarDadosReceitaMensal(
    labels: string[],
    values: number[],
  ): ChartData<'line'> {
    return {
      labels,
      datasets: [
        {
          label: 'Receita Mensal',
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
              chartArea.bottom,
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

  private montarSerieReceitaMensal(
    historico: Array<{ month: number; total: number }>,
  ): Array<{ label: string; total: number }> {
    return [...historico]
      .sort((left, right) => left.month - right.month)
      .map((item) => ({
        label: this.formatarMes(item.month),
        total: item.total,
      }));
  }

  private obterNumeroDoMes(mes: string | number | undefined): number | null {
    if (mes === undefined || mes === null) {
      return null;
    }

    const valor = String(mes).trim();
    const mesNumerico = Number(valor);
    if (Number.isInteger(mesNumerico) && mesNumerico >= 1 && mesNumerico <= 12) {
      return mesNumerico;
    }

    const anoMes = valor.match(/^\d{4}[-/](\d{1,2})$/);
    const mesAno = valor.match(/^(\d{1,2})[-/]\d{4}$/);
    const mesExtraido = Number(anoMes?.[1] ?? mesAno?.[1]);

    return Number.isInteger(mesExtraido) && mesExtraido >= 1 && mesExtraido <= 12
      ? mesExtraido
      : null;
  }

  private formatarMes(month: number): string {
    const agora = new Date();
    return new Date(agora.getFullYear(), month - 1, 1).toLocaleDateString(
      'pt-BR',
      {
        month: 'short',
        year: '2-digit',
      },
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

  private obterCor(index: number): string {
    return this.cores[index % this.cores.length];
  }

  private criarDadosPorCategoria(
    movimentacoes: MovementDTO[],
  ): ChartData<'doughnut'> {
    const categorias = new Map<number, number>();
    movimentacoes.forEach((movimentacao) => {
      const totalAtual = categorias.get(movimentacao.categoryId) ?? 0;
      categorias.set(movimentacao.categoryId, totalAtual + movimentacao.price);
    });

    const valores = Array.from(categorias.values());
    return {
      labels: Array.from(categorias.keys()).map(
        (id) => this.categoriasMap.get(id) ?? `Categoria ${id}`,
      ),
      datasets: [
        {
          data: valores,
          backgroundColor: valores.map((_, index) => this.obterCor(index)),
          hoverBackgroundColor: valores.map((_, index) => this.obterCor(index)),
          borderColor: '#fff',
          borderWidth: 2,
        },
      ],
    };
  }

  private criarDadosPatrimonioPorCategoria(
    patrimonios: PatrimonyDTO[],
  ): ChartData<'pie'> {
    const categorias = new Map<number, number>();
    patrimonios
      .filter(
        (patrimonio) =>
          patrimonio.status === PATRIMONY_STATUS_ATIVO ||
          patrimonio.status == null,
      )
      .forEach((patrimonio) => {
        const totalAtual = categorias.get(patrimonio.categoryId) ?? 0;
        categorias.set(patrimonio.categoryId, totalAtual + patrimonio.price);
      });

    const valores = Array.from(categorias.values());
    return {
      labels: Array.from(categorias.keys()).map(
        (id) => this.categoriasMap.get(id) ?? `Categoria ${id}`,
      ),
      datasets: [
        {
          data: valores,
          backgroundColor: valores.map((_, index) => this.obterCor(index)),
          hoverBackgroundColor: valores.map((_, index) => this.obterCor(index)),
          borderColor: '#fff',
          borderWidth: 2,
        },
      ],
    };
  }
}
