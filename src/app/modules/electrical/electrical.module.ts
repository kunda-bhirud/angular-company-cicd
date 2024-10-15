import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { ElectricalRoutingModule } from './electrical-routing.module';
import { ElectricalDetailsComponent } from './components/electrical-details/electrical-details.component';
import { ElectricalHomeComponent } from './components/electrical-home/electrical-home.component';
import { ElectricalListComponent } from './components/electrical-list/electrical-list.component';
import { Form,FormsModule } from '@angular/forms';
import { ReactiveFormsModule } from '@angular/forms';
@NgModule({
  declarations: [],
  imports: [
    CommonModule,
    ElectricalRoutingModule,
    ElectricalHomeComponent,
    ElectricalDetailsComponent,
    ElectricalListComponent
  ]
})
export class ElectricalModule { }
