import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ApiService } from './api.service';
import { PatrimonyDTO, Page } from '../models/api.models';

@Injectable({
  providedIn: 'root'
})
export class PatrimonyService {

  constructor(private apiService: ApiService) { }

  getPatrimonies(page = 0, size = 10): Observable<Page<PatrimonyDTO>> {
    return this.apiService.get<Page<PatrimonyDTO>>('/patrimonies', { page, size });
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

  deletePatrimony(id: number): Observable<void> {
    return this.apiService.delete<void>(`/patrimonies/${id}`);
  }
}
