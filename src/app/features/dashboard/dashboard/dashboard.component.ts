import { AfterViewInit, Component, OnInit } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { Router } from '@angular/router';
import { Store } from '@ngrx/store';
import { combineLatest, map, Observable, take } from 'rxjs';

import { AuthService } from '../../auth/services/auth.service';
import { PeriodoModalComponent } from '../modal/periodo-modal/periodo-modal.component';
import { NovaMovimentacaoComponent } from '../modal/nova-movimentacao/nova-movimentacao.component';
import { AdicionarPatrimonioComponent } from '../modal/adicionar-patrimonio/adicionar-patrimonio.component';
import {
  MOVEMENT_TYPE_RECEITA_ID,
  PATRIMONY_STATUS_ATIVO,
} from 'src/app/core/models/api.models';
import {
  selectAppDateRange,
  selectAppDespesas,
  selectAppMediaAnualDeReceitas,
  selectAppPatrimonios,
  selectAppReceitas,
} from 'src/app/store';
import * as AppActions from 'src/app/store/actions';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss'],
})
export class DashboardComponent implements OnInit, AfterViewInit {
  userName: string = '';
  rangeData$ = this.store.select(selectAppDateRange);
  mostrarCardReceitaMes = false;
  mostrarCardDespesaMes = false;
  mostrarCardPatrimonioMes = false;
  receitaTotal$!: Observable<number>;
  despesaTotal$!: Observable<number>;
  patrimonioTotal$!: Observable<number>;
  saldoTotal$!: Observable<number>;
  mediaAnualDeReceitas$!: Observable<number>;
  mediaAnualDeDespesas$!: Observable<number>;

  constructor(
    private authService: AuthService,
    private router: Router,
    private dialog: MatDialog,
    public store: Store,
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

    this.store.dispatch(AppActions.buscarCategorias({ userId: user.userId }));

    this.store.dispatch(
      AppActions.buscarPatrimoniosPorMes({ userId: user.userId }),
    );

    const agora = new Date();
    this.store.dispatch(
      AppActions.buscarHistoricoPatrimonio({
        userId: user.userId,
        year: agora.getFullYear(),
        month: agora.getMonth() + 1,
      }),
    );

    this.store.dispatch(
      AppActions.buscarMediaAnualDeReceitas({
        userId: user.userId,
        year: agora.getFullYear(),
      }),
    );

    this.store.dispatch(
      AppActions.buscarReceitasMensais({
        userId: user.userId,
        year: agora.getFullYear(),
      }),
    );

    this.receitaTotal$ = this.store
      .select(selectAppReceitas)
      .pipe(
        map((receitas) =>
          receitas.reduce((acc, receita) => acc + receita.price, 0),
        ),
      );

    this.despesaTotal$ = this.store
      .select(selectAppDespesas)
      .pipe(
        map((despesas) =>
          despesas.reduce((acc, despesa) => acc + despesa.price, 0),
        ),
      );

    this.patrimonioTotal$ = this.store
      .select(selectAppPatrimonios)
      .pipe(
        map((patrimonios) =>
          patrimonios
            .filter(
              (item) =>
                item.status === PATRIMONY_STATUS_ATIVO || item.status == null,
            )
            .reduce((acc, item) => acc + item.price, 0),
        ),
      );

    this.mediaAnualDeReceitas$ = this.store.select(
      selectAppMediaAnualDeReceitas,
    );

    this.saldoTotal$ = combineLatest([
      this.receitaTotal$,
      this.despesaTotal$,
    ]).pipe(map(([receitas, despesas]) => receitas - despesas));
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
        }),
      );
      this.store.dispatch(
        AppActions.buscarPatrimoniosPorMes({ userId: user.userId }),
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
        this.store.dispatch(
          AppActions.setDateRange({
            start: result.dataInicio,
            end: result.dataFim,
          }),
        );
        this.rangeData$.pipe(take(1)).subscribe((range) => {
          this.abrirCardReceitas();
          this.abrirCardDespesas();
          this.abrirCardPatrimonio({
            year: result.dataInicio.getFullYear(),
            month: result.dataInicio.getMonth() + 1,
          });
          const userId = this.authService.getCurrentUser()?.userId;
          if (userId) {
            this.store.dispatch(
              AppActions.buscarPatrimoniosForUser({
                userId,
                year: result.dataInicio.getFullYear(),
                month: result.dataInicio.getMonth() + 1,
              }),
            );
            this.store.dispatch(AppActions.buscarPatrimoniosPorMes({ userId }));
            this.store.dispatch(
              AppActions.buscarHistoricoPatrimonio({
                userId,
                year: result.dataInicio.getFullYear(),
                month: result.dataInicio.getMonth() + 1,
              }),
            );
          }
        });
      }
    });
  }

  abrirCardReceitas(): void {
    this.mostrarCardReceitaMes = true;

    this.rangeData$.pipe(take(1)).subscribe((range) => {
      if (!range.start || !range.end) {
        return;
      }

      this.store.dispatch(
        AppActions.buscarReceitasMes({
          start: range.start,
          end: range.end,
          page: 0,
          size: 100,
        }),
      );
    });
  }

  abrirCardDespesas(): void {
    this.mostrarCardDespesaMes = true;

    this.rangeData$.pipe(take(1)).subscribe((range) => {
      if (!range.start || !range.end) {
        return;
      }

      this.store.dispatch(
        AppActions.buscarDespesasMes({
          start: range.start,
          end: range.end,
          page: 0,
          size: 100,
        }),
      );
    });
  }

  abrirCardPatrimonio(periodo?: { year: number; month: number } | null): void {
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
        }),
      );
    } else {
      this.rangeData$.pipe(take(1)).subscribe((periodo) => {
        if (periodo.end) {
          this.store.dispatch(
            AppActions.buscarPatrimoniosForUser({
              page: 0,
              size: 100,
              userId: user.userId,
              year: periodo.end.getFullYear(),
              month: periodo.end.getMonth() + 1,
            }),
          );
        } else {
          this.store.dispatch(
            AppActions.buscarPatrimoniosForUser({
              page: 0,
              size: 100,
              userId: user.userId,
            }),
          );
        }
      });
    }
  }
}
