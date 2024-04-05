import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { SalonListComponent } from './components/salon-list/salon-list.component';
import { SalonDetailsComponent } from './components/salon-details/salon-details.component';

import { SalonService  } from './services/salon.service';
import { SalonRoutingModule } from './salon-routing.module';
import { SalonHomeComponent } from './components/salon-home/salon-home.component';

@NgModule({
  declarations: [
    SalonListComponent,
    SalonDetailsComponent,
    SalonHomeComponent
  ],
  imports: [
    CommonModule,
    SalonRoutingModule
  ],
  exports:
  [
    CommonModule,
    SalonRoutingModule,
  ],
  providers:[SalonService],
})
export class SalonModule { }
