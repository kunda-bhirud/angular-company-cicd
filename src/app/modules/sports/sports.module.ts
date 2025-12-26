import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { SportsRoutingModule } from './sports-routing.module';
import { SportsHomeComponent } from './components/sports-home/sports-home.component';
import { SportsListComponent } from './components/sports-list/sports-list.component';
import { SportsDetailsComponent } from './components/sports-details/sports-details.component';

import { SharedModule } from '../Shared/Components/shared/shared.module';
import { MatPaginatorModule } from '@angular/material/paginator';
import { NgxPaginationModule } from 'ngx-pagination';

import { SportsService } from './services/sports.service';

@NgModule({
  declarations: [
    SportsHomeComponent,
    SportsListComponent,
    SportsDetailsComponent
  ],
  imports: [
    CommonModule,
    SportsRoutingModule,
    SharedModule,
    MatPaginatorModule,
    NgxPaginationModule
  ],
  exports: [
    CommonModule,
    SportsRoutingModule
  ],
  providers: [SportsService]
})
export class SportsModule { }
