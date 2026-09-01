import { Component, OnInit } from '@angular/core';
import { MatDialogRef } from '@angular/material/dialog';
import {
  CategoryDTO,
  PATRIMONY_STATUS_ATIVO,
  PATRIMONY_TYPE_ID,
  PatrimonyDTO,
} from 'src/app/core/models/api.models';
import { CategoryService } from 'src/app/core/services/category.service';
import { PatrimonyService } from 'src/app/core/services/patrimony.service';
import { AuthService } from 'src/app/features/auth/services/auth.service';

@Component({
  selector: 'app-adicionar-patrimonio',
  templateUrl: './adicionar-patrimonio.component.html',
  styleUrls: ['./adicionar-patrimonio.component.css'],
})
export class AdicionarPatrimonioComponent implements OnInit {
  name = '';
  description = '';
  price: number | null = null;
  data = new Date();
  categoryId: number | null = null;
  readonly typeId = PATRIMONY_TYPE_ID;

  categorias: CategoryDTO[] = [];
  categoriasFiltradas: CategoryDTO[] = [];
  salvando = false;
  erro: string | null = null;

  constructor(
    private dialogRef: MatDialogRef<AdicionarPatrimonioComponent>,
    private patrimonyService: PatrimonyService,
    private categoryService: CategoryService,
    private authService: AuthService
  ) {}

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
      (c) => c.typeId === this.typeId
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
    if (this.formInvalido || this.salvando) {
      return;
    }

    const user = this.authService.getCurrentUser();
    if (!user) {
      this.erro = 'Usuário não autenticado.';
      return;
    }

    const agora = toApiDateTime(new Date());
    const payload = {
      name: this.name.trim(),
      description: this.description.trim() || undefined,
      typeId: this.typeId,
      price: Number(this.price),
      data: toApiDate(this.data),
      categoryId: this.categoryId!,
      userId: user.userId,
      status: PATRIMONY_STATUS_ATIVO,
      createdAt: agora,
      updatedAt: agora,
    } as PatrimonyDTO;

    this.salvando = true;
    this.erro = null;

    this.patrimonyService.createPatrimony(payload).subscribe({
      next: () => {
        this.dialogRef.close({ saved: true });
      },
      error: () => {
        this.salvando = false;
        this.erro = 'Não foi possível salvar o patrimônio.';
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
  return `${year}-${month}-${day}T00:00:00`;
}

function toApiDateTime(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  const hours = String(date.getHours()).padStart(2, '0');
  const minutes = String(date.getMinutes()).padStart(2, '0');
  const seconds = String(date.getSeconds()).padStart(2, '0');
  return `${year}-${month}-${day}T${hours}:${minutes}:${seconds}`;
}
