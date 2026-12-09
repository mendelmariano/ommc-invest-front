import { ChangeDetectionStrategy, Component, EventEmitter, Output } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { Store } from '@ngrx/store';
import { BehaviorSubject, combineLatest, map, Observable, take } from 'rxjs';
import {
  MOVEMENT_TYPE_RECEITA_ID,
  MovementDTO,
} from 'src/app/core/models/api.models';
import { MovementService } from 'src/app/core/services/movement.service';
import * as AppActions from 'src/app/store/actions';
import {
  selectAppCategorias,
  selectAppDateRange,
  selectAppReceitas,
} from '../../../store/selectors';
import {
  NovaMovimentacaoComponent,
  NovaMovimentacaoDialogData,
} from '../modal/nova-movimentacao/nova-movimentacao.component';

@Component({
  selector: 'app-receita-mes',
  templateUrl: './receita-mes.component.html',
  styleUrls: ['./receita-mes.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ReceitaMesComponent {
  @Output() readonly closed = new EventEmitter<void>();
  displayedColumns: string[] = ['name', 'price', 'acoes'];

  categoriaSelecionada: number | null = null;
  categorias$ = this.store.select(selectAppCategorias).pipe(
    map((categorias) =>
      categorias.filter(
        (categoria) => categoria.typeId === MOVEMENT_TYPE_RECEITA_ID,
      ),
    ),
  );
  private readonly categoriaFiltro$ = new BehaviorSubject<number | null>(null);
  dateRange$: Observable<{ start: Date | null; end: Date | null }> =
    this.store.select(selectAppDateRange);
  receitas$: Observable<MovementDTO[]> = combineLatest([
    this.store.select(selectAppReceitas),
    this.categoriaFiltro$,
  ]).pipe(
    map(([receitas, categoriaId]) =>
      categoriaId === null
        ? receitas
        : receitas.filter((receita) => receita.categoryId === categoriaId),
    ),
  );
  totalReceitas$: Observable<number> = this.receitas$.pipe(
    map((receitas) =>
      receitas.reduce((total, receita) => total + receita.price, 0),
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

  editar(receita: MovementDTO): void {
    const modalRef = this.dialog.open(NovaMovimentacaoComponent, {
      width: '600px',
      maxWidth: '95vw',
      autoFocus: false,
      data: { movement: receita, tipo: 'receita' } satisfies NovaMovimentacaoDialogData,
    });

    modalRef.afterClosed().subscribe((result) => {
      if (result?.saved) {
        this.recarregarLista();
      }
    });
  }

  excluir(receita: MovementDTO): void {
    if (!receita?.id) {
      return;
    }

    const confirmar = confirm(
      `Deseja excluir a receita "${receita.name}"?`
    );
    if (!confirmar) {
      return;
    }

    this.movementService.deleteMovement(receita.id).subscribe({
      next: () => this.recarregarLista(),
      error: () => alert('Não foi possível excluir a receita.'),
    });
  }

  private recarregarLista(): void {
    this.dateRange$.pipe(take(1)).subscribe((range) => {
      if (!range?.start || !range?.end) {
        return;
      }

      this.store.dispatch(
        AppActions.buscarReceitasMes({
          start: range.start,
          end: range.end,
          page: 0,
          size: 100,
        })
      );
    });
  }
}
