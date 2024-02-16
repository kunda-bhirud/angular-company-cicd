import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { DoctorsModule } from './modules/doctor/doctors.module';

const routes: Routes = [
  {
    path: 'doctors',
    loadChildren: () => import('./modules/doctor/doctors.module').then(m => m.DoctorsModule)
  },
  {
    path: 'restaurant',
    loadChildren: () => import('./modules/restaurant/restaurant.module').then(m => m.RestaurantModule)
  }
];


@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
