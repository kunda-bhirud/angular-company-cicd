import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { DoctorListComponent } from './components/doctor-list/doctor-list.component';
import { DoctorDetailsComponent } from './components/doctor-details/doctor-details.component';
import { DoctorHomeComponent } from './components/doctor-home/doctor-home.component';
// import { MapViewComponent } from './components/map-view/map-view.component';
const routes: Routes = [
  {
    path: '', component: DoctorHomeComponent,pathMatch: 'full'
  },
  {
    path: 'doctor-home', component: DoctorHomeComponent 
 },
  {
    path: 'doctorlist/:specializationId', component: DoctorListComponent,
  },
  // { path: 'map-view', component: MapViewComponent },
  {
     path: 'doctors/:id', component: DoctorDetailsComponent ,
  },
];
@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class DoctorsRoutingModule { }