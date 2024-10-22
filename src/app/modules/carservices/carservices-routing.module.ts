import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { CarservicesHomeComponent } from './components/carservices-home/carservices-home.component';
import { CarservicesListComponent } from './components/carservices-list/carservices-list.component';
import { CarServicesDetailsComponent } from './components/carservices-details/carservices-details.component';

const routes: Routes = [
  {
    path: '', component: CarservicesHomeComponent, pathMatch:'full'
  },
  {
    path: 'carservices-home', component: CarservicesHomeComponent
 },
 {
  path: 'carservices-list/:specialization_id',
  component: CarservicesListComponent
},
{
  path: 'carservices-details', 
  component:CarServicesDetailsComponent
}
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class CarservicesRoutingModule { }
