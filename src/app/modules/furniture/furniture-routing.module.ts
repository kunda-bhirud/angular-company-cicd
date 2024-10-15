import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { FurnitureHomeComponent } from './components/furniture-home/furniture-home.component';
import { FurnitureListComponent } from './components/furniture-list/furniture-list.component';
import { FurnitureDetailsComponent } from './components/furniture-details/furniture-details.component';

const routes: Routes = [
  {
    path: '', component: FurnitureHomeComponent, pathMatch: 'full'
  },
  {
    path: 'furniture-home', component: FurnitureHomeComponent
  },
  {
    path: 'furniture-list/:specialization_id',
    component: FurnitureListComponent
  },
  {
    path: 'furniture-details/:id', 
    component: FurnitureDetailsComponent
  }
  
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class FurnitureRoutingModule { }
