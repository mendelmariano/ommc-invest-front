import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ApiService } from './api.service';
import { CategoryDTO, Page } from '../models/api.models';

@Injectable({
  providedIn: 'root'
})
export class CategoryService {

  constructor(private apiService: ApiService) { }

  getCategories(page = 0, size = 10): Observable<Page<CategoryDTO>> {
    return this.apiService.get<Page<CategoryDTO>>('/categories', { page, size });
  }

  getCategoryById(id: number): Observable<CategoryDTO> {
    return this.apiService.get<CategoryDTO>(`/categories/${id}`);
  }

  createCategory(category: CategoryDTO): Observable<CategoryDTO> {
    return this.apiService.post<CategoryDTO>('/categories', category);
  }

  updateCategory(id: number, category: CategoryDTO): Observable<CategoryDTO> {
    return this.apiService.put<CategoryDTO>(`/categories/${id}`, category);
  }

  deleteCategory(id: number): Observable<void> {
    return this.apiService.delete<void>(`/categories/${id}`);
  }
}
