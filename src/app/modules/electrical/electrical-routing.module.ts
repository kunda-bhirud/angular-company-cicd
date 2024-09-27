import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ElectricalDetailsComponent } from './components/electrical-details/electrical-details.component';
import { ElectricalHomeComponent } from './components/electrical-home/electrical-home.component';
import { ElectricalListComponent } from './components/electrical-list/electrical-list.component';
const routes: Routes =  [
  {
    path: '', component: ElectricalHomeComponent, pathMatch:'full'
  },
  {
    path: 'electrical-home', component: ElectricalHomeComponent 
 },
 {
  path: 'electrical-list/:specialization_id',
  component: ElectricalListComponent
},
  {
    path: 'electrical-details/:id', component: ElectricalDetailsComponent
  }
];
@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class ElectricalRoutingModule { }
