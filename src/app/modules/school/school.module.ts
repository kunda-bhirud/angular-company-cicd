import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

import { SchoolRoutingModule } from './school-routing.module';
import { SchoolHomeComponent } from './component/school-home/school-home.component';
import { SchoolService } from './service/school.service';
import { FormsModule } from '@angular/forms';
import { SharedModule } from '../Shared/Components/shared/shared.module';
import { NgxPaginationModule } from 'ngx-pagination';
import { MatPaginatorModule } from '@angular/material/paginator';
import { SchoolDetailsComponent } from './component/school-details/school-details.component';
import { SchoolListComponent } from './component/school-list/school-list.component';
// import { MapViewComponent } from './components/map-view/map-view.component';


  @NgModule({
    declarations: [
      SchoolHomeComponent,
     
      // MapViewComponent
     ],

  imports: [
    CommonModule,
    SchoolRoutingModule,
    SchoolDetailsComponent,
    SchoolListComponent,
     
    RouterModule,
    FormsModule,
    SharedModule,
    NgxPaginationModule,
    MatPaginatorModule
  ],
  
exports:[
  CommonModule,
  SchoolRoutingModule
],
providers: [SchoolService],

})
export class SchoolModule { }
