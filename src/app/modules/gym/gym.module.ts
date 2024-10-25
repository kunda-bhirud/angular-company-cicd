import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { GymRoutingModule } from './gym-routing.module';
import { GymHomeComponent } from './Components/gym-home/gym-home.component';
import { GymListComponent } from './Components/gym-list/gym-list.component';
import { GymDetailsComponent } from './Components/gym-details/gym-details.component';


@NgModule({
  declarations: [],
  imports: [
    CommonModule,
    GymRoutingModule,
    GymHomeComponent,
    GymListComponent,
    GymDetailsComponent
  ]
})
export class GymModule { }
