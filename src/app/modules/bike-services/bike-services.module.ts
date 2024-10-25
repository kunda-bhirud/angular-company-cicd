import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { BikeServicesRoutingModule } from './bike-services-routing.module';
import { BikeHomeComponent} from './Components/bike-home/bike-home.component';
import { BikeListComponent } from './Components/bike-list/bike-list.component';
import { BikeDetailsComponent } from './Components/bike-details/bike-details.component';

@NgModule({
  declarations: [],
  imports: [
    CommonModule,
    BikeServicesRoutingModule,
    BikeHomeComponent,
    BikeListComponent,
    BikeDetailsComponent
  ]
})
export class BikeServicesModule { }
