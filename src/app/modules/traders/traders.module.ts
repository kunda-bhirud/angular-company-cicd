import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Form,FormsModule } from '@angular/forms';
import { ReactiveFormsModule } from '@angular/forms';
import { TradersHomeComponent } from './components/traders-home/traders-home.component';
import { TradersDetailsComponent } from './components/traders-details/traders-details.component';
import { TradersRoutingModule } from './traders-routing.module';
import { TradersListComponent } from './components/traders-list/traders-list.component';


@NgModule({
  declarations: [],
  imports: [
    CommonModule,
    TradersRoutingModule,
    TradersDetailsComponent,
    TradersHomeComponent,
    TradersListComponent,
    ReactiveFormsModule,FormsModule
  ]
})
export class TradersModule { }
