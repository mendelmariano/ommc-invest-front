import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { NO_ERRORS_SCHEMA } from '@angular/core';
import { of } from 'rxjs';

import { NovaMovimentacaoComponent } from './nova-movimentacao.component';
import { MovementService } from 'src/app/core/services/movement.service';
import { CategoryService } from 'src/app/core/services/category.service';
import { AuthService } from 'src/app/features/auth/services/auth.service';

describe('NovaMovimentacaoComponent', () => {
  let component: NovaMovimentacaoComponent;
  let fixture: ComponentFixture<NovaMovimentacaoComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [NovaMovimentacaoComponent],
      schemas: [NO_ERRORS_SCHEMA],
      providers: [
        { provide: MatDialogRef, useValue: { close: jasmine.createSpy('close') } },
        { provide: MAT_DIALOG_DATA, useValue: null },
        {
          provide: MovementService,
          useValue: { createMovement: jasmine.createSpy('createMovement') },
        },
        {
          provide: CategoryService,
          useValue: {
            getCategories: () => of({ content: [] }),
          },
        },
        {
          provide: AuthService,
          useValue: { getCurrentUser: () => ({ userId: 'u1' }) },
        },
      ],
    });
    fixture = TestBed.createComponent(NovaMovimentacaoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
