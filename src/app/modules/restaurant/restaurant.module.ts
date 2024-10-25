import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { RestaurantRoutingModule } from './restaurant-routing.module';
import { RestaurantListComponent } from './components/restaurant-list/restaurant-list.component';
import { RestaurantService } from './services/restaurant.service';
import { SharedModule } from '../Shared/Components/shared/shared.module';
import { RestaurantDetailsComponent } from './components/restaurant-details/restaurant-details.component';
import { RestaurantHomeComponent } from './components/restaurant-home/restaurant-home.component';

import { MatPaginatorModule } from '@angular/material/paginator';
import { NgxPaginationModule } from 'ngx-pagination';

@NgModule({
  declarations: [
  RestaurantHomeComponent
  ],
  imports: [
    CommonModule,
    RestaurantRoutingModule,
    SharedModule,
    MatPaginatorModule,
    NgxPaginationModule,
    RestaurantListComponent,
    RestaurantDetailsComponent

  ],
  exports:
  [
    CommonModule,
    RestaurantRoutingModule,
  ],
  providers: [RestaurantService],
})
export class RestaurantModule { }