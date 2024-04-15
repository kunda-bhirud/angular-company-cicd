import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { RestaurantListComponent } from './components/restaurant-list/restaurant-list.component';
import { RestaurantDetailsComponent } from './components/restaurant-details/restaurant-details.component';
import { RestaurantHomeComponent } from './components/restaurant-home/restaurant-home.component';

const routes: Routes = [
  {
    path: '',
    component: RestaurantHomeComponent,
    pathMatch: 'full'
  },
  {
    path: 'restaurant-home',
    component: RestaurantHomeComponent
  },
  { path: 'restaurantlist/:specializationId',
   component: RestaurantListComponent },
  { 
    path: 'restaurant/:id', 
    component: RestaurantDetailsComponent 
  }
  
];
 
@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class RestaurantRoutingModule { }