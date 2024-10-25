import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { CourierServiceHomeComponent } from './components/courier-service-home/courier-service-home.component';
import { CourierServiceListComponent } from './components/courier-service-list/courier-service-list.component';
import { CourierServiceDetailsComponent } from './components/courier-service-details/courier-service-details.component';

const routes: Routes = [
  {
    path: '', component: CourierServiceHomeComponent, pathMatch:'full'
  },
  {
    path: 'courierService-home', component: CourierServiceHomeComponent
 },
 {
  path: 'courierService-list/:specialization_id',
  component: CourierServiceListComponent
},
{
  path: 'courierService-details', 
  component:CourierServiceDetailsComponent
}
];
@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class CourierServiceRoutingModule { }
