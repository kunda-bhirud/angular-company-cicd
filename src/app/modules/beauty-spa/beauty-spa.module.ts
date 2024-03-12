import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { BeautySpaRoutingModule } from './beauty-spa-routing.module';
import { BeautySpaListComponent } from './components/beauty-spa-list/beauty-spa-list.component';
import { BeautySpaService } from './services/beauty-spa.service';

@NgModule({
  declarations: [BeautySpaListComponent],
  imports: [
    CommonModule, 
    BeautySpaRoutingModule
  ],
  exports:
  [
    CommonModule,
    BeautySpaRoutingModule,
    BeautySpaListComponent
  ],
  providers: [BeautySpaService],
})
export class BeautySpaModule { }
