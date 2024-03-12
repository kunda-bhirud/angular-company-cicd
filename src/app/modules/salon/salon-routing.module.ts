import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { SalonListComponent } from './components/salon-list/salon-list.component';
import { SalonDetailsComponent } from './components/salon-details/salon-details.component';

const routes: Routes = [
  {
    path: '', component: SalonListComponent
  },
  {
    path: 'SalonListComponent', component: SalonListComponent
  },
  {
    path: 'SalonDetailsComponent', component: SalonDetailsComponent
  }
];
 
@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class SalonRoutingModule { }
