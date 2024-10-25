import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { GoldshopRoutingModule } from './goldshop-routing.module';
import { GoldshopDetailsComponent } from './components/goldshop-details/goldshop-details.component';
import { GoldshopHomeComponent } from './components/goldshop-home/goldshop-home.component';
import { GoldshopListComponent } from './components/goldshop-list/goldshop-list.component';


@NgModule({
  declarations: [],
  imports: [
    CommonModule,
    GoldshopRoutingModule,
    GoldshopDetailsComponent,
    GoldshopHomeComponent,
    GoldshopListComponent
  ]
})
export class GoldshopModule { }
