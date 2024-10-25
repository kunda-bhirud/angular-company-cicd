import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { StainlessSteelRoutingModule } from './stainless-steel-routing.module';
import { StainlessSteelHomeComponent } from './components/stainless-steel-home/stainless-steel-home.component';
import { StainlessSteelListComponent } from './components/stainless-steel-list/stainless-steel-list.component';
import { StainlessSteelDetailsComponent } from './components/stainless-steel-details/stainless-steel-details.component';
import { StainlessSteelService } from './services/stainless-steel.service';
import { SharedModule } from '../Shared/Components/shared/shared.module';


@NgModule({
  declarations: [],
  imports: [
    CommonModule,
    StainlessSteelRoutingModule,
    StainlessSteelHomeComponent,
    StainlessSteelListComponent,
    StainlessSteelDetailsComponent,
    SharedModule,
    
  ],
  exports:[
    CommonModule,
    StainlessSteelRoutingModule
  ],
  providers: [StainlessSteelService],
  
})
export class StainlessSteelModule { }
