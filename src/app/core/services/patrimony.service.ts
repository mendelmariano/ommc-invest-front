import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ApiService } from './api.service';
import { MonthlyPatrimonyTotalDTO, PatrimonyDTO, Page } from '../models/api.models';

@Injectable({
  providedIn: 'root'
})
export class PatrimonyService {

  constructor(private apiService: ApiService) { }

  getPatrimonies(page = 0, size = 10): Observable<Page<PatrimonyDTO>> {
    return this.apiService.get<Page<PatrimonyDTO>>('/patrimonies', { page, size });
  }

  getPatrimoniesForUser(page = 0, size = 10, userId: string, year: number, month: number): Observable<Page<PatrimonyDTO>> {
    return this.apiService.get<Page<PatrimonyDTO>>(`/patrimonies/forUser/${userId}`, { page, size, year, month });
  }

  getPatrimonyTotalForUser(userId: string, year: number, month: number): Observable<number> {
    return this.apiService.get<number>(`/patrimonies/forUser/${userId}/total`, { year, month });
  }

  getPatrimoniesUntilDate(
    userId: string,
    year: number,
    month: number,
    page: number = 0,
    size: number = 100,
  ): Observable<PatrimonyDTO[]> {
    return this.apiService.get<PatrimonyDTO[]>(
      `/patrimonies/forUser/${userId}/untilDate`,
      { year, month, page, size }
    );
  }

  getPatrimonyTotalsByMonthForUser(userId: string): Observable<MonthlyPatrimonyTotalDTO[]> {
    return this.apiService.get<MonthlyPatrimonyTotalDTO[]>(`/patrimonies/forUser/${userId}/totals-by-month`);
  }

  getPatrimonyById(id: number): Observable<PatrimonyDTO> {
    return this.apiService.get<PatrimonyDTO>(`/patrimonies/${id}`);
  }

  createPatrimony(patrimony: PatrimonyDTO): Observable<PatrimonyDTO> {
    return this.apiService.post<PatrimonyDTO>('/patrimonies', patrimony);
  }

  updatePatrimony(id: number, patrimony: PatrimonyDTO): Observable<PatrimonyDTO> {
    return this.apiService.put<PatrimonyDTO>(`/patrimonies/${id}`, patrimony);
  }

  updatePatrimonyValue(id: number, patrimony: PatrimonyDTO): Observable<PatrimonyDTO> {
    return this.apiService.put<PatrimonyDTO>(`/patrimonies/${id}/price-date`, patrimony);
  }

  resgatarPatrimonio(id: number): Observable<PatrimonyDTO> {
    return this.apiService.post<PatrimonyDTO>(`/patrimonies/${id}/resgatar`, {});
  }

  deletePatrimony(id: number): Observable<void> {
    return this.apiService.delete<void>(`/patrimonies/${id}`);
  }
}
