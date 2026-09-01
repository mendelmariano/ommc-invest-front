import { Component, Inject, Input, OnInit, Optional } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { CategoryService } from 'src/app/core/services/category.service';
import { PatrimonyService } from 'src/app/core/services/patrimony.service';
import {
  CategoryDTO,
  PATRIMONY_STATUS_ATIVO,
  PATRIMONY_TYPE_ID,
  PatrimonyDTO,
} from 'src/app/core/models/api.models';

export interface EditarPatrimonioDialogData {
  patrimony: PatrimonyDTO;
  tipo: string;
}

@Component({
  selector: 'app-editar-patrimonio',
  templateUrl: './editar-patrimonio.component.html',
  styleUrls: ['./editar-patrimonio.component.css'],
})
export class EditarPatrimonioComponent implements OnInit {
  readonly patrimonioOriginal: PatrimonyDTO;

  name = '';
  description = '';
  price: number | null = null;
  data = new Date();
  categoryId: number | null = null;
  typeId = PATRIMONY_TYPE_ID;

  categorias: CategoryDTO[] = [];
  categoriasFiltradas: CategoryDTO[] = [];
  salvando = false;
  erro: string | null = null;

  constructor(
    private dialogRef: MatDialogRef<EditarPatrimonioComponent>,
    private patrimonyService: PatrimonyService,
    private categoryService: CategoryService,
    @Optional()
    @Inject(MAT_DIALOG_DATA)
    public dialogData: EditarPatrimonioDialogData | null
  ) {
    if (!dialogData?.patrimony) {
      throw new Error('Patrimônio não informado para o modal.');
    }

    const dataPreenchimento =
  dialogData.tipo === 'ATUALIZACAO'
    ? new Date()
    : parseApiDate(dialogData.patrimony.data);

    this.patrimonioOriginal = dialogData.patrimony;
    this.name = dialogData.patrimony.name ?? '';
    this.description = dialogData.patrimony.description ?? '';
    this.price = dialogData.patrimony.price;
    this.data = dataPreenchimento;
    this.categoryId = dialogData.patrimony.categoryId;
    this.typeId = dialogData.patrimony.typeId ?? PATRIMONY_TYPE_ID;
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

  filtrarCategorias(): void {
    this.categoriasFiltradas = this.categorias.filter(
      (c) => c.typeId === PATRIMONY_TYPE_ID
    );
  }

  get formInvalido(): boolean {
    return (
      !this.name.trim() ||
      this.price == null ||
      this.price < 0 ||
      !this.categoryId ||
      !this.data
    );
  }

  salvar(): void {
    if (this.formInvalido || this.salvando || !this.patrimonioOriginal.id) {
      return;
    }

    const payload: PatrimonyDTO = {
      ...this.patrimonioOriginal,
      name: this.name.trim(),
      description: this.description.trim() || undefined,
      price: Number(this.price),
      data: toApiDate(this.data),
      categoryId: this.categoryId!,
      typeId: this.typeId,
      status: this.patrimonioOriginal.status ?? PATRIMONY_STATUS_ATIVO,
    };

    this.salvando = true;
    this.erro = null;

    if (this.dialogData.tipo === 'EDICAO'){

      this.patrimonyService
      .updatePatrimony(this.patrimonioOriginal.id, payload)
      .subscribe({
        next: () => {
          this.dialogRef.close({ saved: true });
        },
        error: () => {
          this.salvando = false;
          this.erro = 'Não foi possível atualizar o patrimônio.';
        },
      });
     } else if (this.dialogData.tipo === 'ATUALIZACAO') {
      this.patrimonyService
      .updatePatrimonyValue(this.patrimonioOriginal.id, payload)
      .subscribe({
        next: () => {
          this.dialogRef.close({ saved: true });
        },
        error: () => {
          this.salvando = false;
          this.erro = 'Não foi possível atualizar o patrimônio.';
        },
      });
    }

    
  }

  cancelar(): void {
    this.dialogRef.close();
  }
}

function toApiDate(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}T00:00:00`;
}

function parseApiDate(value: string): Date {
  const [datePart] = value.split('T');
  const [year, month, day] = datePart.split('-').map(Number);
  return new Date(year, month - 1, day);
}
