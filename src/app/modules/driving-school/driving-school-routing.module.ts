import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { DrivingSchoolDetailsComponent } from './components/driving-school-details/driving-school-details.component';
import { DrivingSchoolHomeComponent } from './components/driving-school-home/driving-school-home.component';
import { DrivingSchoolListComponent } from './components/driving-school-list/driving-school-list.component';

const routes: Routes = [
  {
    path: '', component:DrivingSchoolHomeComponent, pathMatch: 'full'
  },
  {
    path: 'driving-school-home', component:DrivingSchoolHomeComponent
  },
  {
    path: 'driving-school-list/:specialization_id',
    component: DrivingSchoolListComponent
  },
  {
    path: 'driving-school-details',
    component: DrivingSchoolDetailsComponent
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class DrivingSchoolRoutingModule { }
