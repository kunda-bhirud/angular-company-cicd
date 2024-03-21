import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DoctorsRoutingModule } from './doctors-routing.module';
import { DoctorHomeComponent } from './components/doctor-home/doctor-home.component';
import { DoctorListComponent } from './components/doctor-list/doctor-list.component';
import { DoctorsService } from './services/doctors.service';


@NgModule({
  declarations: [
    DoctorHomeComponent,
   DoctorListComponent,
   
 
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
