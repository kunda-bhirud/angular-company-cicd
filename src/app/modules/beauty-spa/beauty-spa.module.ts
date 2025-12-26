import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { BeautySpaRoutingModule } from './beauty-spa-routing.module';

// Standalone Components
import { BeautySpaListComponent } from './components/beauty-spa-list/beauty-spa-list.component';
import { BeautySpaHomeComponent } from './components/beauty-spa-home/beauty-spa-home.component';

// Non-standalone component
import { BeautySpaDetailsComponent } from './components/beauty-spa-details/beauty-spa-details.component';

@NgModule({
  declarations: [
    BeautySpaDetailsComponent     // ONLY this one
  ],
  imports: [
    CommonModule,
    FormsModule,
    BeautySpaRoutingModule,

    // standalone components go here
    BeautySpaListComponent,
    BeautySpaHomeComponent
  ]
})
export class BeautySpaModule { }
