import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { BeautySpaRoutingModule } from './beauty-spa-routing.module';
import { BeautySpaListComponent } from './components/beauty-spa-list/beauty-spa-list.component';
import { BeautySpaService } from './services/beauty-spa.service';
import { BeautySpaHomeComponent } from './components/beauty-spa-home/beauty-spa-home.component';
import { BeautySpaDetailsComponent } from './components/beauty-spa-details/beauty-spa-details.component';

import { MatPaginatorModule } from '@angular/material/paginator';
import { NgxPaginationModule } from 'ngx-pagination';

@NgModule({
  declarations: [BeautySpaListComponent, 
    BeautySpaHomeComponent,
  BeautySpaDetailsComponent],
  imports: [
    CommonModule, 
    BeautySpaRoutingModule,
    MatPaginatorModule,
    NgxPaginationModule
  ],
  exports:
  [
    CommonModule,
    BeautySpaRoutingModule,
  ],
  providers: [BeautySpaService],
})
export class BeautySpaModule { }
