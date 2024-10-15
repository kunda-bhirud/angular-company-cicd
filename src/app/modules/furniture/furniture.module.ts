import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { FurnitureRoutingModule } from './furniture-routing.module';
import { FurnitureHomeComponent } from './components/furniture-home/furniture-home.component';
import { FurnitureListComponent } from './components/furniture-list/furniture-list.component';
import { FurnitureDetailsComponent } from './components/furniture-details/furniture-details.component';
import { FormsModule } from '@angular/forms';
import { SharedModule } from '../Shared/Components/shared/shared.module';
import { NgxPaginationModule } from 'ngx-pagination';
import { MatPaginatorModule } from '@angular/material/paginator';
import { HttpClientModule } from '@angular/common/http';


@NgModule({
  declarations: [
    FurnitureHomeComponent
  ],
  imports: [
    CommonModule,
    FurnitureRoutingModule,
    FurnitureListComponent,
    FurnitureDetailsComponent,
    FormsModule,
    SharedModule,
    NgxPaginationModule,
    MatPaginatorModule,
    HttpClientModule
  ]
})
export class FurnitureModule { }
