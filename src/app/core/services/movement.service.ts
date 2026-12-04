import { Injectable } from '@angular/core';
import { map, Observable } from 'rxjs';
import { ApiService } from './api.service';
import { MovementDTO, Page, ReceitaMensalDTO } from '../models/api.models';

@Injectable({
  providedIn: 'root',
})
export class MovementService {
  constructor(private apiService: ApiService) {}

  getMovements(page = 0, size = 10): Observable<Page<MovementDTO>> {
    return this.apiService.get<Page<MovementDTO>>('/movements', { page, size });
  }

  getMovementById(id: string): Observable<MovementDTO> {
    return this.apiService.get<MovementDTO>(`/movements/${id}`);
  }

  createMovement(movement: MovementDTO): Observable<MovementDTO> {
    return this.apiService.post<MovementDTO>('/movements', movement);
  }

  updateMovement(id: string, movement: MovementDTO): Observable<MovementDTO> {
    return this.apiService.put<MovementDTO>(`/movements/${id}`, movement);
  }

  deleteMovement(id: string): Observable<void> {
    return this.apiService.delete<void>(`/movements/${id}`);
  }

  /**
   * GET /movements/receitas?page=&size=&start=&end=
   * `start` e `end` no formato esperado pelo backend (ex.: yyyy-MM-dd).
   */
  getReceitas(
    page = 0,
    size = 10,
    start?: string,
    end?: string,
  ): Observable<Page<MovementDTO>> {
    return this.apiService.get<Page<MovementDTO>>(
      '/movements/receitasPaginated',
      {
        page,
        size,
        start,
        end,
      },
    );
  }

  getDespesas(
    page = 0,
    size = 10,
    start?: string,
    end?: string,
  ): Observable<Page<MovementDTO>> {
    return this.apiService.get<Page<MovementDTO>>(
      '/movements/despesasPaginated',
      {
        page,
        size,
        start,
        end,
      },
    );
  }

  /** Atalho para o dashboard: período em Date, retorna só o conteúdo da página. */
  getReceitasMes(
    start: Date,
    end: Date,
    page = 0,
    size = 100,
  ): Observable<MovementDTO[]> {
    return this.getReceitas(page, size, toApiDate(start), toApiDate(end)).pipe(
      map((response) => response.content),
    );
  }

  getDespesasMes(
    start: Date,
    end: Date,
    page = 0,
    size = 100,
  ): Observable<MovementDTO[]> {
    return this.getDespesas(page, size, toApiDate(start), toApiDate(end)).pipe(
      map((response) => response.content),
    );
  }

  getMediaReceitasAnuais(year: number): Observable<number> {
    return this.apiService.get<number>(
      `/movements/media-receitas-anuais/${year}`,
    );
  }

  getMediaDespesasAnuais(year: number): Observable<number> {
    return this.apiService.get<number>(
      `/movements/media-despesas-anuais/${year}`,
    );
  }

  getReceitasMensais(year: number): Observable<ReceitaMensalDTO[]> {
    return this.apiService.get<ReceitaMensalDTO[]>(
      `/movements/receitas-mensais/${year}`,
    );
  }
}

function toApiDate(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}
