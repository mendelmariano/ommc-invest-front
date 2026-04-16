import { Component } from '@angular/core';
import { MatDialogRef } from '@angular/material/dialog';
import { Store } from '@ngrx/store';
import * as AppActions from 'src/app/store/actions';

@Component({
  selector: 'app-periodo-modal',
  templateUrl: './periodo-modal.component.html',
  styleUrls: ['./periodo-modal.component.css'],
})
export class PeriodoModalComponent {
  dataInicio: Date;
  dataFim: Date;

  constructor(
    private dialogRef: MatDialogRef<PeriodoModalComponent>,
    public store: Store,
  ) {
    const hoje = new Date();

    this.dataInicio = new Date(hoje.getFullYear(), hoje.getMonth(), 1);

    this.dataFim = new Date();
  }

  get periodoInvalido(): boolean {
    return this.dataFim < this.dataInicio;
  }

  confirmar(): void {
    if (this.periodoInvalido) {
      return;
    }
    this.store.dispatch(
      AppActions.setDateRange({ start: this.dataInicio, end: this.dataFim }),
    );
    this.dialogRef.close({
      dataInicio: this.dataInicio,
      dataFim: this.dataFim,
    });
  }

  cancelar(): void {
    this.dialogRef.close();
  }
}
