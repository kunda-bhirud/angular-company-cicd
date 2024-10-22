import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { SchoolHomeComponent } from './component/school-home/school-home.component';
import { SchoolListComponent } from './component/school-list/school-list.component';
import { SchoolDetailsComponent } from './component/school-details/school-details.component';
const routes: Routes =  [
  {
    path: '', 
    component: SchoolHomeComponent, 
    pathMatch: 'full'
  },
  {
    path: 'school-home', 
    component: SchoolHomeComponent 
  },
  {
    path: 'school-list/:specializationId',
    component: SchoolListComponent
  },
  {
    path: 'school-details', 
    component: SchoolDetailsComponent
  }
];
@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class SchoolRoutingModule { }