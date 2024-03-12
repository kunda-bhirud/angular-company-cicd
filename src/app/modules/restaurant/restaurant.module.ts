import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { RestaurantRoutingModule } from './restaurant-routing.module';
import { RestaurantListComponent } from './components/restaurant-list/restaurant-list.component';
import { RestaurantService } from './services/restaurant.service';

@NgModule({
  declarations: [RestaurantListComponent],
  imports: [
    CommonModule,
    RestaurantRoutingModule
  ],
  exports:
  [
    CommonModule,
    RestaurantRoutingModule,
    RestaurantListComponent
  ], 
  providers: [RestaurantService],
})
export class RestaurantModule { }
