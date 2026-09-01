import { Component, OnInit } from '@angular/core';
import { MatDialogRef } from '@angular/material/dialog';
import { Store } from '@ngrx/store';
import { Observable, take } from 'rxjs';
import * as AppActions from 'src/app/store/actions';
import { selectAppDateRange } from 'src/app/store/selectors';

@Component({
  selector: 'app-periodo-modal',
  templateUrl: './periodo-modal.component.html',
  styleUrls: ['./periodo-modal.component.css'],
})
export class PeriodoModalComponent implements OnInit {
  dataInicio: Date;
  dataFim: Date;

  $dataRange: Observable<{
    start: Date | null;
    end: Date | null;
  }> = this.store.select(selectAppDateRange);

  constructor(
    private dialogRef: MatDialogRef<PeriodoModalComponent>,
    public store: Store,
  ) {
    const hoje = new Date();

    this.dataInicio = new Date(hoje.getFullYear(), hoje.getMonth(), 1);

    this.dataFim = new Date();
  }

  ngOnInit(): void {
    this.verificaPeriodoPreenchido();
  }

  get periodoInvalido(): boolean {
    return this.dataFim < this.dataInicio;
  }

  confirmar(): void {
    if (this.periodoInvalido) {
      return;
    }

    this.store.dispatch(
      AppActions.setDateRange({
        start: this.dataInicio,
        end: this.dataFim,
      }),
    );

    this.dialogRef.close({
      dataInicio: this.dataInicio,
      dataFim: this.dataFim,
    });
  }

  cancelar(): void {
    this.dialogRef.close();
  }

  verificaPeriodoPreenchido(): void {
    this.$dataRange
      .pipe(take(1))
      .subscribe((periodo) => {
        if (periodo?.start) {
          this.dataInicio = new Date(periodo.start);
        }
  
        if (periodo?.end) {
          this.dataFim = new Date(periodo.end);
        }
      });
  }
}