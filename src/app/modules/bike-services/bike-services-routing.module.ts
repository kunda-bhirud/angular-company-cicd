import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { BikeHomeComponent } from './Components/bike-home/bike-home.component';
import { BikeListComponent } from './Components/bike-list/bike-list.component';
import { BikeDetailsComponent } from './Components/bike-details/bike-details.component';

const routes: Routes = [{
  path: '', component: BikeHomeComponent, pathMatch:'full'
},
{
  path: 'bike-home', component: BikeHomeComponent
},
{
path: 'bike-list/:specialization_id',
component: BikeListComponent
},
{
path: 'bike-details', 
component: BikeDetailsComponent
}];


@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class BikeServicesRoutingModule { }
