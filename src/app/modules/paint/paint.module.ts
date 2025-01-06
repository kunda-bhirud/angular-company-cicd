import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { PaintRoutingModule } from './paint-routing.module';
import { PaintHomeComponent } from './Components/paint-home/paint-home.component';
import { PaintListComponent } from './Components/paint-list/paint-list.component';
import { PaintDetailsComponent } from './Components/paint-details/paint-details.component';


@NgModule({
  declarations: [],
  imports: [
    CommonModule,
    PaintRoutingModule,
    PaintHomeComponent,
    PaintListComponent,
    PaintDetailsComponent,
    FormsModule
  ]
})
export class PaintModule { }
