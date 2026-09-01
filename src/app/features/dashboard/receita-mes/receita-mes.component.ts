import { ChangeDetectionStrategy, Component, EventEmitter, Output } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { Store } from '@ngrx/store';
import { Observable, take } from 'rxjs';
import { MovementDTO } from 'src/app/core/models/api.models';
import { MovementService } from 'src/app/core/services/movement.service';
import * as AppActions from 'src/app/store/actions';
import { selectAppDateRange, selectAppReceitas } from '../../../store/selectors';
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

  dateRange$: Observable<{ start: Date | null; end: Date | null }> =
    this.store.select(selectAppDateRange);
  receitas$: Observable<MovementDTO[]> = this.store.select(selectAppReceitas);

  constructor(
    private readonly store: Store,
    private readonly dialog: MatDialog,
    private readonly movementService: MovementService
  ) {}

  fechar(): void {
    this.closed.emit();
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
