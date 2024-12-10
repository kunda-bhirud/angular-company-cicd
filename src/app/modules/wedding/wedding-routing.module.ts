import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { WeddingHomeComponent } from './components/wedding-home/wedding-home.component';
import { WeddingListComponent } from './components/wedding-list/wedding-list.component';
import { WeddingDetailsComponent } from './components/wedding-details/wedding-details.component';

const routes: Routes = [
  {
    path: '', 
    component: WeddingHomeComponent, 
    pathMatch: 'full'
  },
  {
    path: 'wedding-home', 
    component: WeddingHomeComponent 
  },
  {
    path: 'wedding-list/:specializationId',
    component: WeddingListComponent
  },
  {
    path: 'wedding-details', 
    component: WeddingDetailsComponent
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class WeddingRoutingModule { }
