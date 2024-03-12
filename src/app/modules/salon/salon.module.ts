import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { SalonListComponent } from './components/salon-list/salon-list.component';
import { SalonDetailsComponent } from './components/salon-details/salon-details.component';

import { SalonService  } from './services/salon.service';
import { SalonRoutingModule } from './salon-routing.module';

@NgModule({
  declarations: [
    SalonListComponent,
    SalonDetailsComponent
  ],
  imports: [
    CommonModule,
    SalonRoutingModule
  ],
  exports:
  [
    CommonModule,
    SalonRoutingModule,
    SalonListComponent,
    SalonDetailsComponent
  ],
  providers:[SalonService],
})
export class SalonModule { }
