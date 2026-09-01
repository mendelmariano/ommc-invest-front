import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PeriodoModalComponent } from './periodo-modal.component';

describe('PeriodoModalComponent', () => {
  let component: PeriodoModalComponent;
  let fixture: ComponentFixture<PeriodoModalComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [PeriodoModalComponent]
    });
    fixture = TestBed.createComponent(PeriodoModalComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
