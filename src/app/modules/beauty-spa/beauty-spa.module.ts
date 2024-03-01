import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { BeautySpaRoutingModule } from './beauty-spa-routing.module';

@NgModule({
  declarations: [],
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
