import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { SanitaryRoutingModule } from './sanitary-routing.module';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { SanitaryHomeComponent } from './components/sanitary-home/sanitary-home.component';
import { SanitaryListComponent } from './components/sanitary-list/sanitary-list.component';
import { SanitaryDetailsComponent } from './components/sanitary-details/sanitary-details.component';
import { SharedModule } from '../Shared/Components/shared/shared.module';
import { NgxPaginationModule } from 'ngx-pagination';
import { MatPaginatorModule } from '@angular/material/paginator';
import { HttpClientModule } from '@angular/common/http';


@NgModule({
  declarations: [
    SanitaryHomeComponent
  ],
  imports: [
    CommonModule,
    SanitaryRoutingModule,
    ReactiveFormsModule,
    SanitaryListComponent,
    FormsModule,
    SharedModule,
    NgxPaginationModule,
    MatPaginatorModule,
    HttpClientModule,
    SanitaryDetailsComponent
  ]
})
export class SanitaryModule { }
