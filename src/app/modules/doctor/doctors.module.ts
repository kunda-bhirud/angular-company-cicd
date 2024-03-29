import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DoctorsRoutingModule } from './doctors-routing.module';
import { DoctorHomeComponent } from './components/doctor-home/doctor-home.component';
import { DoctorListComponent } from './components/doctor-list/doctor-list.component';
import { DoctorsService } from './services/doctors.service';
import { DoctorDetailsComponent } from './components/doctor-details/doctor-details.component';


@NgModule({
  declarations: [
    DoctorHomeComponent,
   DoctorListComponent,
   DoctorDetailsComponent
   
 
  ],
  imports: [
   CommonModule,
    DoctorsRoutingModule,
    
  ],
  exports:[
    CommonModule,
    DoctorsRoutingModule
  ],
  providers: [DoctorsService],
})
export class DoctorsModule { 

}
