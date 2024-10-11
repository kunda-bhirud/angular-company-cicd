import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import {StudioService} from './services/studio.service'; 
import { StudioRoutingModule } from './studio-routing.module';
import { StudioHomeComponent } from './components/studio-home/studio-home.component';
import { StudioListComponent } from './components/studio-list/studio-list.component';
import { StudioDetailsComponent } from './components/studio-details/studio-details.component';


@NgModule({
  declarations: [
    StudioDetailsComponent 
  ],
  imports: [
    CommonModule,
    StudioRoutingModule,
    StudioHomeComponent,
    StudioListComponent
  ],

  providers: [StudioService],

  exports: [
    StudioDetailsComponent  // Export if you need to use it outside this module
  ]



})
export class StudioModule { }
