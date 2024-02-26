import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DoctorDetailsComponent } from './components/doctor-details/doctor-details.component';
import { DoctorListComponent } from './components/doctor-list/doctor-list.component';


@NgModule({
  declarations: [
    DoctorDetailsComponent,
    DoctorListComponent
  ],
  imports: [
    CommonModule
  ],
  exports:[
    DoctorDetailsComponent,
    DoctorListComponent
  ]
})
export class DoctorModule { }
