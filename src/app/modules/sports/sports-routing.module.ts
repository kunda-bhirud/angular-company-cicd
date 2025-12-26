import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { SportsHomeComponent } from './components/sports-home/sports-home.component';
import { SportsListComponent } from './components/sports-list/sports-list.component';
import { SportsDetailsComponent } from './components/sports-details/sports-details.component';

const routes: Routes = [
  {
    path: '',
    component: SportsHomeComponent,
    pathMatch: 'full'
  },
  {
    path: 'sports-home',
    component: SportsHomeComponent
  },
  // List page receives sport ID instead of category
  {
    path: 'sports-list/:id',
    component: SportsListComponent
  },
  // Details page receives stadium ID
  {
    path: 'sports-details/:id',
    component: SportsDetailsComponent
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class SportsRoutingModule {}

