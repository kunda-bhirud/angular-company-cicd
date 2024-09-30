import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { StudioRoutingModule } from './studio-routing.module';
import { StudioHomeComponent } from './components/studio-home/studio-home.component';
import { StudioListComponent } from './components/studio-list/studio-list.component';
import { StudioDetailsComponent } from './components/studio-details/studio-details.component';


@NgModule({
  declarations: [],
  imports: [
    CommonModule,
    StudioRoutingModule,
    StudioHomeComponent,
    StudioListComponent,
    StudioDetailsComponent
  ]
})
export class StudioModule { }
