import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HotelRoutingModule } from './hotel-routing.module';
import { HotelHomeComponent } from './component/hotel-home/hotel-home.component';
import { HotelListComponent } from './component/hotel-list/hotel-list.component';
import { HotelDetailsComponent } from './component/hotel-details/hotel-details.component';
import { SharedModule } from '../Shared/Components/shared/shared.module'; // Import SharedModule
import { HotelService } from './services/hotel.service';

@NgModule({
  declarations: [
    HotelHomeComponent
  ],
  imports: [
    CommonModule,
    HotelRoutingModule,
    SharedModule,
    HotelListComponent,
    HotelDetailsComponent,
  ],
  providers: [HotelService],
})
export class HotelModule { }
