import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

import { SchoolRoutingModule } from './school-routing.module';
import { SchoolDetailsComponent } from './component/school-details/school-details.component';
import { SchoolHomeComponent } from './component/school-home/school-home.component';
import { SchoolListComponent } from './component/school-list/school-list.component';
@NgModule({
  declarations: [],
  imports: [
    CommonModule,
    SchoolRoutingModule,
    SchoolDetailsComponent,
    SchoolHomeComponent,
    SchoolListComponent,
    RouterModule
  ]
})
export class SchoolModule { }
