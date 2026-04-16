import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ApiService } from './api.service';
import { MovementDTO, Page } from '../models/api.models';

@Injectable({
  providedIn: 'root'
})
export class MovementService {

  constructor(private apiService: ApiService) { }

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
}
