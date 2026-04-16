import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ApiService } from './api.service';
import { TypeDTO, Page } from '../models/api.models';

@Injectable({
  providedIn: 'root'
})
export class TypeService {

  constructor(private apiService: ApiService) { }

  getTypes(page = 0, size = 10): Observable<Page<TypeDTO>> {
    return this.apiService.get<Page<TypeDTO>>('/types', { page, size });
  }

  getTypeById(id: number): Observable<TypeDTO> {
    return this.apiService.get<TypeDTO>(`/types/${id}`);
  }

  createType(type: TypeDTO): Observable<TypeDTO> {
    return this.apiService.post<TypeDTO>('/types', type);
  }

  updateType(id: number, type: TypeDTO): Observable<TypeDTO> {
    return this.apiService.put<TypeDTO>(`/types/${id}`, type);
  }

  deleteType(id: number): Observable<void> {
    return this.apiService.delete<void>(`/types/${id}`);
  }
}
