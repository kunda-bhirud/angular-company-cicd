import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { DrivingSchoolRoutingModule } from './driving-school-routing.module';
import { DrivingSchoolDetailsComponent } from './components/driving-school-details/driving-school-details.component';
import { DrivingSchoolHomeComponent } from './components/driving-school-home/driving-school-home.component';
import { DrivingSchoolListComponent } from './components/driving-school-list/driving-school-list.component';

@NgModule({
  declarations: [],
  imports: [
    CommonModule,
    DrivingSchoolRoutingModule,
    DrivingSchoolDetailsComponent,
    DrivingSchoolHomeComponent,
    DrivingSchoolListComponent
  ]
})
export class DrivingSchoolModule { }
