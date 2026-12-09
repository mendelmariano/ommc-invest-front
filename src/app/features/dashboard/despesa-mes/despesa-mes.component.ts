import { ChangeDetectionStrategy, Component, EventEmitter, Output } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { Store } from '@ngrx/store';
import { BehaviorSubject, combineLatest, map, Observable, take } from 'rxjs';
import {
  MOVEMENT_TYPE_DESPESA_ID,
  MovementDTO,
} from 'src/app/core/models/api.models';
import { MovementService } from 'src/app/core/services/movement.service';
import * as AppActions from 'src/app/store/actions';
import {
  selectAppCategorias,
  selectAppDateRange,
  selectAppDespesas,
} from '../../../store/selectors';
import {
  NovaMovimentacaoComponent,
  NovaMovimentacaoDialogData,
} from '../modal/nova-movimentacao/nova-movimentacao.component';

@Component({
  selector: 'app-despesa-mes',
  templateUrl: './despesa-mes.component.html',
  styleUrls: ['./despesa-mes.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DespesaMesComponent {
  @Output() readonly closed = new EventEmitter<void>();
  displayedColumns: string[] = ['name', 'price', 'acoes'];

  categoriaSelecionada: number | null = null;
  categorias$ = this.store.select(selectAppCategorias).pipe(
    map((categorias) =>
      categorias.filter(
        (categoria) => categoria.typeId === MOVEMENT_TYPE_DESPESA_ID,
      ),
    ),
  );
  private readonly categoriaFiltro$ = new BehaviorSubject<number | null>(null);
  dateRange$ = this.store.select(selectAppDateRange);
  despesas$: Observable<MovementDTO[]> = combineLatest([
    this.store.select(selectAppDespesas),
    this.categoriaFiltro$,
  ]).pipe(
    map(([despesas, categoriaId]) =>
      categoriaId === null
        ? despesas
        : despesas.filter((despesa) => despesa.categoryId === categoriaId),
    ),
  );
  totalDespesas$: Observable<number> = this.despesas$.pipe(
    map((despesas) =>
      despesas.reduce((total, despesa) => total + despesa.price, 0),
    ),
  );

  constructor(
    private readonly store: Store,
    private readonly dialog: MatDialog,
    private readonly movementService: MovementService
  ) {}

  fechar(): void {
    this.closed.emit();
  }

  filtrarPorCategoria(categoriaId: number | null): void {
    this.categoriaSelecionada = categoriaId;
    this.categoriaFiltro$.next(categoriaId);
  }

  editar(despesa: MovementDTO): void {
    const modalRef = this.dialog.open(NovaMovimentacaoComponent, {
      width: '600px',
      maxWidth: '95vw',
      autoFocus: false,
      data: { movement: despesa, tipo: 'despesa' } satisfies NovaMovimentacaoDialogData,
    });

    modalRef.afterClosed().subscribe((result) => {
      if (result?.saved) {
        this.recarregarLista();
      }
    });
  }

  excluir(despesa: MovementDTO): void {
    if (!despesa?.id) {
      return;
    }

    const confirmar = confirm(
      `Deseja excluir a despesa "${despesa.name}"?`
    );
    if (!confirmar) {
      return;
    }

    this.movementService.deleteMovement(despesa.id).subscribe({
      next: () => this.recarregarLista(),
      error: () => alert('Não foi possível excluir a despesa.'),
    });
  }

  private recarregarLista(): void {
    this.dateRange$.pipe(take(1)).subscribe((range) => {
      if (!range?.start || !range?.end) {
        return;
      }

      this.store.dispatch(
        AppActions.buscarDespesasMes({
          start: range.start,
          end: range.end,
          page: 0,
          size: 100,
        })
      );
    });
  }
}
