import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { SalonListComponent } from './components/salon-list/salon-list.component';
import { SalonDetailsComponent } from './components/salon-details/salon-details.component';
import { SalonHomeComponent } from './components/salon-home/salon-home.component';


import { SalonService  } from './services/salon.service';
import { SalonRoutingModule } from './salon-routing.module';

import { MatPaginatorModule } from '@angular/material/paginator';
import { NgxPaginationModule } from 'ngx-pagination';
import { SharedModule } from '../Shared/Components/shared/shared.module';

@NgModule({
  declarations: [
    SalonListComponent,
    SalonHomeComponent

  ],
  imports: [
    CommonModule,
    SalonRoutingModule,
    MatPaginatorModule,
    NgxPaginationModule,
    SharedModule,
    SalonDetailsComponent
  ],
  exports:
  [
    CommonModule,
    SalonRoutingModule,
  ],
  providers:[SalonService],
})
export class SalonModule { }
