import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { GymHomeComponent } from './Components/gym-home/gym-home.component';
import { GymListComponent } from './Components/gym-list/gym-list.component';
import { GymDetailsComponent } from './Components/gym-details/gym-details.component';


const routes: Routes = [{
  path: '', component: GymHomeComponent, pathMatch:'full'
},
{
  path: 'gym-home', component: GymHomeComponent
},
{
path: 'gym-list/:specialization_id',
component: GymListComponent
},
{
path: 'gym-details', 
component: GymDetailsComponent
}
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class GymRoutingModule { }
