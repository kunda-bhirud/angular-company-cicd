import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { BeautySpaRoutingModule } from './beauty-spa-routing.module';
import { BeautySpaListComponent } from './components/beauty-spa-list/beauty-spa-list.component';

@NgModule({
  declarations: [BeautySpaListComponent],
  imports: [
    CommonModule,
    BeautySpaRoutingModule
  ],
  exports:
  [
    CommonModule,
    BeautySpaRoutingModule
  ]
})
export class BeautySpaModule { }
