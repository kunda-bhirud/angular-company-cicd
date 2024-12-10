import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

import { WeddingRoutingModule } from './wedding-routing.module';
import { FormsModule } from '@angular/forms';
import { WeddingHomeComponent } from './components/wedding-home/wedding-home.component';
import { WeddingListComponent } from './components/wedding-list/wedding-list.component';
import { WeddingDetailsComponent } from './components/wedding-details/wedding-details.component';
import { SharedModule } from '../Shared/Components/shared/shared.module';
import { NgxPaginationModule } from 'ngx-pagination';
import { MatPaginatorModule } from '@angular/material/paginator';



@NgModule({
  declarations: [
    WeddingHomeComponent,
    WeddingListComponent
  ],
  imports: [
    CommonModule,
    WeddingRoutingModule,
    WeddingDetailsComponent,

    RouterModule,
    FormsModule,
    SharedModule,
    NgxPaginationModule,
    MatPaginatorModule
  ]
})
export class WeddingModule { }
