import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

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
