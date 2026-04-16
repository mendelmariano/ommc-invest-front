import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HTTP_INTERCEPTORS } from '@angular/common/http';

import { AuthInterceptor } from './interceptors/auth.interceptor';
import { ApiService } from './services/api.service';
import { UserService } from './services/user.service';
import { CategoryService } from './services/category.service';
import { MovementService } from './services/movement.service';
import { PatrimonyService } from './services/patrimony.service';
import { ProfileService } from './services/profile.service';
import { TypeService } from './services/type.service';

@NgModule({
  declarations: [],
  imports: [
    CommonModule
  ],
  providers: [
    {
      provide: HTTP_INTERCEPTORS,
      useClass: AuthInterceptor,
      multi: true
    },
    ApiService,
    UserService,
    CategoryService,
    MovementService,
    PatrimonyService,
    ProfileService,
    TypeService
  ]
})
export class CoreModule { }
