import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { SalonListComponent } from './components/salon-list/salon-list.component';
import { SalonDetailsComponent } from './components/salon-details/salon-details.component';
import { SalonHomeComponent } from './components/salon-home/salon-home.component';

const routes: Routes = [
  {
    path: '', component: SalonHomeComponent, pathMatch: 'full' 
  },
  {
    path: 'salonhome', component: SalonHomeComponent 
  },
  {
    path: 'salonlist/:specializationId', component: SalonListComponent 
  },
  {
    path: 'salon-details/:id', component: SalonDetailsComponent 
  }
];
 
@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class SalonRoutingModule { }
