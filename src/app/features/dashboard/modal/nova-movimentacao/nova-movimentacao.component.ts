import { Component, Inject, OnInit, Optional } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { CategoryService } from 'src/app/core/services/category.service';
import { MovementService } from 'src/app/core/services/movement.service';
import { AuthService } from 'src/app/features/auth/services/auth.service';
import {
  CategoryDTO,
  MOVEMENT_TYPE_DESPESA_ID,
  MOVEMENT_TYPE_RECEITA_ID,
  MovementDTO,
} from 'src/app/core/models/api.models';

export type TipoMovimentacao = 'receita' | 'despesa';

export interface NovaMovimentacaoDialogData {
  movement?: MovementDTO;
  tipo?: TipoMovimentacao;
}

@Component({
  selector: 'app-nova-movimentacao',
  templateUrl: './nova-movimentacao.component.html',
  styleUrls: ['./nova-movimentacao.component.css'],
})
export class NovaMovimentacaoComponent implements OnInit {
  tipo: TipoMovimentacao = 'receita';
  name = '';
  price: number | null = null;
  data = new Date();
  categoryId: number | null = null;
  modoEdicao = false;
  private movimentoOriginal: MovementDTO | null = null;

  categorias: CategoryDTO[] = [];
  categoriasFiltradas: CategoryDTO[] = [];
  salvando = false;
  erro: string | null = null;

  constructor(
    private dialogRef: MatDialogRef<NovaMovimentacaoComponent>,
    private movementService: MovementService,
    private categoryService: CategoryService,
    private authService: AuthService,
    @Optional()
    @Inject(MAT_DIALOG_DATA)
    private dialogData: NovaMovimentacaoDialogData | null
  ) {
    if (dialogData?.movement) {
      this.modoEdicao = true;
      this.movimentoOriginal = dialogData.movement;
      this.tipo =
        dialogData.tipo ??
        (dialogData.movement.typeId === MOVEMENT_TYPE_RECEITA_ID
          ? 'receita'
          : 'despesa');
      this.name = dialogData.movement.name ?? '';
      this.price = dialogData.movement.price;
      this.data = parseApiDate(dialogData.movement.data);
      this.categoryId = dialogData.movement.categoryId;
    } else if (dialogData?.tipo) {
      this.tipo = dialogData.tipo;
    }
  }

  ngOnInit(): void {
    this.categoryService.getCategories(0, 100).subscribe({
      next: (page) => {
        this.categorias = page.content ?? [];
        this.filtrarCategorias();
      },
      error: () => {
        this.erro = 'Não foi possível carregar as categorias.';
      },
    });
  }

  get typeId(): number {
    return this.tipo === 'receita'
      ? MOVEMENT_TYPE_RECEITA_ID
      : MOVEMENT_TYPE_DESPESA_ID;
  }

  onTipoChange(): void {
    this.categoryId = null;
    this.filtrarCategorias();
  }

  filtrarCategorias(): void {
    this.categoriasFiltradas = this.categorias.filter(
      (c) => c.typeId === this.typeId
    );
  }

  get formInvalido(): boolean {
    return (
      !this.name.trim() ||
      this.price == null ||
      this.price <= 0 ||
      !this.categoryId ||
      !this.data
    );
  }

  salvar(): void {
    if (this.formInvalido || this.salvando) {
      return;
    }

    const user = this.authService.getCurrentUser();
    if (!user) {
      this.erro = 'Usuário não autenticado.';
      return;
    }

    const movimento = {
      name: this.name.trim(),
      data: toApiDate(this.data),
      typeId: this.typeId,
      price: Number(this.price),
      categoryId: this.categoryId!,
      userId: user.userId,
    } as MovementDTO;

    this.salvando = true;
    this.erro = null;

    const request$ = this.modoEdicao && this.movimentoOriginal?.id
      ? this.movementService.updateMovement(this.movimentoOriginal.id, {
          ...this.movimentoOriginal,
          name: movimento.name,
          data: movimento.data,
          typeId: movimento.typeId,
          price: movimento.price,
          categoryId: movimento.categoryId,
        })
      : this.movementService.createMovement(movimento);

    request$.subscribe({
      next: (salvo) => {
        this.dialogRef.close({ saved: true, typeId: salvo.typeId });
      },
      error: () => {
        this.salvando = false;
        this.erro = this.modoEdicao
          ? 'Não foi possível atualizar a movimentação.'
          : 'Não foi possível salvar a movimentação.';
      },
    });
  }

  cancelar(): void {
    this.dialogRef.close();
  }
}

function toApiDate(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function parseApiDate(value: string): Date {
  const [year, month, day] = value.split('-').map(Number);
  return new Date(year, month - 1, day);
}
