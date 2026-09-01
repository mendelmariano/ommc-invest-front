import { ChangeDetectionStrategy, Component, EventEmitter, Output } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';
import {
  PATRIMONY_STATUS_RESGATADO,
  PatrimonyDTO,
} from 'src/app/core/models/api.models';
import { PatrimonyService } from 'src/app/core/services/patrimony.service';
import { AuthService } from 'src/app/features/auth/services/auth.service';
import * as AppActions from 'src/app/store/actions';
import { selectAppPatrimonios } from '../../../store/selectors';
import {
  EditarPatrimonioComponent,
  EditarPatrimonioDialogData,
} from '../modal/editar-patrimonio/editar-patrimonio.component';
import { AdicionarPatrimonioComponent } from '../modal/adicionar-patrimonio/adicionar-patrimonio.component';

@Component({
  selector: 'app-patrimonio-mes',
  templateUrl: './patrimonio-mes.component.html',
  styleUrls: ['./patrimonio-mes.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PatrimonioMesComponent {
  @Output() readonly closed = new EventEmitter<void>();
  displayedColumns: string[] = ['name', 'price', 'status', 'acoes'];

  readonly statusResgatado = PATRIMONY_STATUS_RESGATADO;

  patrimonios$: Observable<PatrimonyDTO[]> = this.store.select(selectAppPatrimonios);

  constructor(
    private readonly store: Store,
    private readonly dialog: MatDialog,
    private readonly authService: AuthService,
    private readonly patrimonyService: PatrimonyService
  ) {}

  fechar(): void {
    this.closed.emit();
  }

  adicionar(): void {
    const modalRef = this.dialog.open(AdicionarPatrimonioComponent, {
      width: '600px',
      maxWidth: '95vw',
      autoFocus: false,
    });

    modalRef.afterClosed().subscribe((result) => {
      if (result?.saved) {
        this.recarregarLista();
      }
    });
  }

  editar(patrimonio: PatrimonyDTO): void {
    const modalRef = this.dialog.open(EditarPatrimonioComponent, {
      width: '600px',
      maxWidth: '95vw',
      autoFocus: false,
      data: { patrimony: patrimonio, tipo: 'EDICAO' } satisfies EditarPatrimonioDialogData,
    });

    modalRef.afterClosed().subscribe((result) => {
      if (result?.saved) {
        this.recarregarLista();
      }
    });
  }
  atualizar(patrimonio: PatrimonyDTO): void {
    const modalRef = this.dialog.open(EditarPatrimonioComponent, {
      width: '600px',
      maxWidth: '95vw',
      autoFocus: false,
      data: { patrimony: patrimonio, tipo: 'ATUALIZACAO' } satisfies EditarPatrimonioDialogData,
    });

    modalRef.afterClosed().subscribe((result) => {
      if (result?.saved) {
        this.recarregarLista();
      }
    });
  }

  resgatar(patrimonio: PatrimonyDTO): void {
    if (!patrimonio?.id || patrimonio.status === PATRIMONY_STATUS_RESGATADO) {
      return;
    }

    const confirmar = confirm(
      `Deseja resgatar o patrimônio "${patrimonio.name}"?`
    );
    if (!confirmar) {
      return;
    }

    this.patrimonyService.resgatarPatrimonio(patrimonio.id).subscribe({
      next: () => this.recarregarLista(),
      error: () => alert('Não foi possível resgatar o patrimônio.'),
    });
  }

  labelStatus(status: number | undefined): string {
    if (status === PATRIMONY_STATUS_RESGATADO) {
      return 'Resgatado';
    }
    return 'Ativo';
  }

  private recarregarLista(): void {
    const user = this.authService.getCurrentUser();
    if (!user) {
      return;
    }

    this.store.dispatch(
      AppActions.buscarPatrimoniosForUser({
        page: 0,
        size: 100,
        userId: user.userId,
      })
    );
  }
}
