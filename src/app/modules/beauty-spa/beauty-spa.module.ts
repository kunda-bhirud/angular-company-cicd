import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { BeautySpaRoutingModule } from './beauty-spa-routing.module';
import { BeautySpaListComponent } from './components/beauty-spa-list/beauty-spa-list.component';
import { BeautySpaHomeComponent } from './components/beauty-spa-home/beauty-spa-home.component';
import { BeautySpaDetailsComponent } from './components/beauty-spa-details/beauty-spa-details.component';



@NgModule({
  declarations: [],
  imports: [
    CommonModule,
    BeautySpaRoutingModule,
    BeautySpaListComponent, 
    BeautySpaHomeComponent,
  BeautySpaDetailsComponent
],

  
})
export class BeautySpaModule { }
