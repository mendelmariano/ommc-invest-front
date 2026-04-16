import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ApiService } from './api.service';
import { ProfileDTO, Page } from '../models/api.models';

@Injectable({
  providedIn: 'root'
})
export class ProfileService {

  constructor(private apiService: ApiService) { }

  getProfiles(page = 0, size = 10): Observable<Page<ProfileDTO>> {
    return this.apiService.get<Page<ProfileDTO>>('/profiles', { page, size });
  }

  getProfileById(id: number): Observable<ProfileDTO> {
    return this.apiService.get<ProfileDTO>(`/profiles/${id}`);
  }

  createProfile(profile: ProfileDTO): Observable<ProfileDTO> {
    return this.apiService.post<ProfileDTO>('/profiles', profile);
  }

  updateProfile(id: number, profile: ProfileDTO): Observable<ProfileDTO> {
    return this.apiService.put<ProfileDTO>(`/profiles/${id}`, profile);
  }

  deleteProfile(id: number): Observable<void> {
    return this.apiService.delete<void>(`/profiles/${id}`);
  }
}
