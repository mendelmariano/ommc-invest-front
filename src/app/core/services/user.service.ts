import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ApiService } from './api.service';
import { UserDTO, Page } from '../models/api.models';

@Injectable({
  providedIn: 'root'
})
export class UserService {

  constructor(private apiService: ApiService) { }

  getUsers(page = 0, size = 10): Observable<Page<UserDTO>> {
    return this.apiService.get<Page<UserDTO>>('/users', { page, size });
  }

  getUserById(id: string): Observable<UserDTO> {
    return this.apiService.get<UserDTO>(`/users/${id}`);
  }

  createUser(user: UserDTO): Observable<UserDTO> {
    return this.apiService.post<UserDTO>('/users', user);
  }

  updateUser(id: string, user: UserDTO): Observable<UserDTO> {
    return this.apiService.put<UserDTO>(`/users/${id}`, user);
  }

  deleteUser(id: string): Observable<void> {
    return this.apiService.delete<void>(`/users/${id}`);
  }
}
