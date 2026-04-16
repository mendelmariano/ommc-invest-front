
import { Component, OnInit } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { Router } from '@angular/router';
import { AuthService } from '../../auth/services/auth.service';
import { PeriodoModalComponent } from '../modal/periodo-modal/periodo-modal.component';
import { Store } from '@ngrx/store';
import { selectAppDateRange } from 'src/app/store';
import * as AppActions from 'src/app/store/actions';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss'],
})
export class DashboardComponent implements OnInit {
  userName: string = '';
  rangeData$ = this.store.select(selectAppDateRange);

  constructor(
    private authService: AuthService,
    private router: Router,
    private dialog: MatDialog,
    public store: Store
  ) {}

  ngOnInit(): void {
    const user = this.authService.getCurrentUser();
    if (user) {
      this.userName = user.userName;
    } else {
      this.router.navigate(['/auth']);
    }
    this.abrirModalIntervalo();
  }

  logout(): void {
    this.authService.logout();
    this.router.navigate(['/auth']);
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
        this.rangeData$.subscribe((range) => {
          console.log('Período atual no estado global:', range);
        });

        // Aqui você pode despachar uma ação para atualizar o estado global com o período selecionado
      }
    });
  }
}
