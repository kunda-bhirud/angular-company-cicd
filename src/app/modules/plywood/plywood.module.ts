import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Form, FormsModule } from '@angular/forms';
import { ReactiveFormsModule } from '@angular/forms';
import { plywoodService } from './services/plywood.service';
import { PlywoodRoutingModule } from './plywood-routing.module';
import { PlywoodHomeComponent } from './components/plywood-home/plywood-home.component';
import { PlywoodListComponent } from './components/plywood-list/plywood-list.component';
import { PlywoodDetailsComponent } from './components/plywood-details/plywood-details.component';
import { SharedModule } from '../Shared/Components/shared/shared.module';
import { NgxPaginationModule } from 'ngx-pagination';
import { MatPaginatorModule } from '@angular/material/paginator';
@NgModule({
  declarations: [],
  imports: [
    CommonModule,
    PlywoodRoutingModule,
    ReactiveFormsModule,
    PlywoodHomeComponent,
    PlywoodListComponent,
    PlywoodDetailsComponent,
    FormsModule,
    SharedModule,
    NgxPaginationModule,MatPaginatorModule
  ],
  exports:[
    CommonModule,
    PlywoodRoutingModule
  ],
  providers: [plywoodService],
})
export class PlywoodModule { }
