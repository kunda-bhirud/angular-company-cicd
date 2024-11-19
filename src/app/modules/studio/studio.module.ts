import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { StudioRoutingModule } from './studio-routing.module';
import { StudioHomeComponent } from './components/studio-home/studio-home.component';
import { StudioListComponent } from './components/studio-list/studio-list.component';
import { StudioDetailsComponent } from './components/studio-details/studio-details.component';
import { SharedModule } from '../Shared/Components/shared/shared.module';
import { HttpClientModule } from '@angular/common/http';


@NgModule({
  declarations: [
    StudioHomeComponent,
    StudioDetailsComponent 
  ],
  imports: [
    CommonModule,
    StudioRoutingModule,
    StudioListComponent,
    SharedModule
  ],
  exports: [
    StudioDetailsComponent  // Export if you need to use it outside this module
  ]


})
export class StudioModule { }