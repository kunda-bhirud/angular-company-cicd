import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { CarservicesRoutingModule } from './carservices-routing.module';
import { FormsModule,ReactiveFormsModule } from '@angular/forms';
import { CarservicesHomeComponent } from './components/carservices-home/carservices-home.component';
import { CarservicesListComponent } from './components/carservices-list/carservices-list.component';
import { SharedModule } from '../Shared/Components/shared/shared.module';
import { NgxPaginationModule } from 'ngx-pagination';
import { MatPaginatorModule } from '@angular/material/paginator';
import { HttpClientModule } from '@angular/common/http';
import { CarServicesDetailsComponent } from './components/carservices-details/carservices-details.component';


@NgModule({
  declarations: [
    CarservicesHomeComponent
  ],
  imports: [
    CommonModule,
    CarservicesRoutingModule,
    ReactiveFormsModule,
    CarservicesListComponent,
    FormsModule,
    SharedModule,
    NgxPaginationModule,
    MatPaginatorModule,
    HttpClientModule,
    CarServicesDetailsComponent
  ]
})
export class CarservicesModule { }
