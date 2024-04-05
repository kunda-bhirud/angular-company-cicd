import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { BeautySpaRoutingModule } from './beauty-spa-routing.module';
import { BeautySpaListComponent } from './components/beauty-spa-list/beauty-spa-list.component';
import { BeautySpaService } from './services/beauty-spa.service';
import { BeautySpaHomeComponent } from './components/beauty-spa-home/beauty-spa-home.component';
import { BeautySpaDetailsComponent } from './components/beauty-spa-details/beauty-spa-details.component';

@NgModule({
  declarations: [BeautySpaListComponent, 
    BeautySpaHomeComponent,
  BeautySpaDetailsComponent],
  imports: [
    CommonModule, 
    BeautySpaRoutingModule
  ],
  exports:
  [
    CommonModule,
    BeautySpaRoutingModule,
  ],
  providers: [BeautySpaService],
})
export class BeautySpaModule { }
