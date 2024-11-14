import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HotelHomeComponent } from './component/hotel-home/hotel-home.component';
import { HotelListComponent } from './component/hotel-list/hotel-list.component';
import { HotelDetailsComponent } from './component/hotel-details/hotel-details.component';

const routes: Routes =  [
  {
    path: '', 
    component: HotelHomeComponent, 
    pathMatch: 'full'
  },
  {
    path: 'hotel-home', 
    component: HotelHomeComponent
  },
  {
    path: 'hotel-list/:specializationId',
    component: HotelListComponent
  },
  {
    path: 'hotel-details/:id', 
    component: HotelDetailsComponent
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class HotelRoutingModule { }
