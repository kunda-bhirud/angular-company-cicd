import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { CharteredAccountantRoutingModule } from './chartered-accountant-routing.module';
import { CharteredAccountantHomeComponent } from './components/chartered-accountant-home/chartered-accountant-home.component';
import { CharteredAccountantListComponent } from './components/chartered-accountant-list/chartered-accountant-list.component';
import { CharteredAccountantDetailsComponent } from './components/chartered-accountant-details/chartered-accountant-details.component';
import { RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { SharedModule } from '../Shared/Components/shared/shared.module';
import { NgxPaginationModule } from 'ngx-pagination';
import { MatPaginatorModule } from '@angular/material/paginator';


@NgModule({
  declarations: [
    CharteredAccountantHomeComponent
  ],
  imports: [
    CommonModule,
    CharteredAccountantRoutingModule,
    CharteredAccountantListComponent,
    CharteredAccountantDetailsComponent,
    RouterModule,
    FormsModule,
    SharedModule,
    NgxPaginationModule,
    MatPaginatorModule
  ]
})
export class CharteredAccountantModule { }
