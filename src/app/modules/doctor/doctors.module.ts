import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DoctorsRoutingModule } from './doctors-routing.module';
import { DoctorHomeComponent } from './components/doctor-home/doctor-home.component';
import { DoctorsService } from './services/doctors.service';
import { FormsModule } from '@angular/forms';
import { SharedModule } from '../Shared/Components/shared/shared.module';
import { DoctorListComponent } from './components/doctor-list/doctor-list.component';
import { DoctorDetailsComponent } from './components/doctor-details/doctor-details.component';
import { NgxPaginationModule } from 'ngx-pagination';
import { MatPaginatorModule } from '@angular/material/paginator';


@NgModule({
  declarations: [
    DoctorHomeComponent,
    DoctorListComponent,
    DoctorDetailsComponent
  ],
  imports: [
    CommonModule,
    DoctorsRoutingModule,
    FormsModule,
    SharedModule,
    NgxPaginationModule,
    MatPaginatorModule
  ],
  exports:[
    CommonModule,
    DoctorsRoutingModule
  ],
  providers: [DoctorsService],
})
export class DoctorsModule { }